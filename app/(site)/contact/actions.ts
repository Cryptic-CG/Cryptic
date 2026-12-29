"use server";

import { headers } from "next/headers";
import nodemailer from "nodemailer";
import { site } from "@/lib/site";
import { type ContactState, type Field, services } from "./fields";

// Best effort only: each server instance keeps its own count.
const recent = new Map<string, number[]>();
const WINDOW = 10 * 60 * 1000;
const LIMIT = 5;

function tooMany(ip: string) {
  const now = Date.now();
  if (recent.size > 5000) recent.clear();
  const times = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW);
  times.push(now);
  recent.set(ip, times);
  return times.length > LIMIT;
}

export async function sendEnquiry(_: ContactState, form: FormData): Promise<ContactState> {
  const read = (key: string, max: number) => {
    const value = form.get(key);
    return typeof value === "string" ? value.trim().slice(0, max) : "";
  };
  const oneLine = (text: string) => text.replace(/[\r\n]+/g, " ");
  const values: Record<Field, string> = {
    name: oneLine(read("name", 120)),
    email: oneLine(read("email", 200)),
    business: oneLine(read("business", 160)),
    service: read("service", 80),
    message: read("message", 5000),
  };

  // Hidden field that people never see. Bots that fill it get a normal-looking reply.
  if (read("website", 200)) return { status: "sent", values };

  const errors: ContactState["errors"] = {};
  if (!values.name) errors.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Enter an email address like name@example.com.";
  if (!services.includes(values.service)) errors.service = "Choose the service you need.";
  if (values.message.length < 10) errors.message = "Tell us a little about the project, in at least 10 characters.";
  if (Object.keys(errors).length) return { status: "invalid", errors, values };

  const { SMTP_USER, SMTP_PASSWORD, SMTP_HOST = "smtp.zoho.com", SMTP_PORT = "465", CONTACT_TO } = process.env;
  if (!SMTP_USER || !SMTP_PASSWORD) {
    console.error("Contact form: SMTP_USER and SMTP_PASSWORD are not set, so the enquiry was not sent.");
    return { status: "unavailable", values };
  }

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (tooMany(ip)) return { status: "limited", values };

  try {
    const port = Number(SMTP_PORT);
    await nodemailer
      .createTransport({
        host: SMTP_HOST,
        port,
        secure: port === 465,
        requireTLS: port !== 465,
        auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
        connectionTimeout: 10_000,
        greetingTimeout: 10_000,
        socketTimeout: 15_000,
      })
      .sendMail({
        from: { name: `${site.name} website`, address: SMTP_USER },
        to: CONTACT_TO || SMTP_USER,
        replyTo: { name: values.name, address: values.email },
        subject: `Website enquiry: ${values.service} from ${values.name}`,
        text: [
          `Name: ${values.name}`,
          `Email: ${values.email}`,
          `Business: ${values.business || "Not given"}`,
          `Service: ${values.service}`,
          "",
          values.message,
        ].join("\n"),
      });
    return { status: "sent", values };
  } catch (error) {
    console.error("Contact form: sending failed.", error instanceof Error ? error.message : error);
    return { status: "failed", values };
  }
}

import { randomUUID } from "node:crypto";
import { sql } from "./db";
import {
  CONTACT_CONSENT,
  CONSENT_VERSION,
  CONTRACTOR_CONSENT,
  HOMEOWNER_CONSENT,
} from "./consent";

export type LeadKind = "homeowner" | "contractor" | "contact";

export type StoredLead = {
  id: string;
  created_at: string;
  kind: LeadKind;
  zip: string | null;
  issue_type: string | null;
  property_type: string | null;
  timeline: string | null;
  owns_home: string | null;
  name: string;
  phone: string | null;
  email: string;
  company: string | null;
  service_area: string | null;
  message: string | null;
  page_url: string;
  city_slug: string | null;
  consent_version: string;
  consent_text: string;
  webhook_status: string;
};

const ISSUE_TYPES = new Set([
  "slab",
  "pier-and-beam",
  "inspection",
  "crawl-space",
  "drainage",
  "cracks",
  "not-sure",
]);
const PROPERTY_TYPES = new Set(["single-family", "townhome", "condo", "other"]);
const TIMELINES = new Set(["asap", "1-3-months", "3-plus-months", "researching"]);
const OWNERSHIP = new Set(["yes", "no"]);

const hits = new Map<string, number[]>();

export function rateLimit(key: string, limit = 6, windowMs = 10 * 60 * 1000): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  return true;
}

function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().replace(/\s+/g, " ").slice(0, max);
}

function isTexasZip(zip: string): boolean {
  if (!/^\d{5}$/.test(zip)) return false;
  const n = Number(zip);
  return (n >= 75000 && n <= 79999) || (n >= 73300 && n <= 73399) || (n >= 88500 && n <= 88599);
}

function validEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 120;
}

function validPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return digits.length === 10 || (digits.length === 11 && digits.startsWith("1"));
}

function pageUrl(value: unknown): string {
  const raw = clean(value, 300);
  if (raw.startsWith("/") && !raw.startsWith("//")) return raw;
  return "/";
}

function citySlug(value: unknown): string | null {
  const raw = clean(value, 80);
  return /^[a-z0-9-]+$/.test(raw) ? raw : null;
}

export function parseHomeowner(body: Record<string, unknown>) {
  const zip = clean(body.zip, 5);
  const issueType = clean(body.issueType, 40);
  const propertyType = clean(body.propertyType, 40);
  const timeline = clean(body.timeline, 40);
  const ownsHome = clean(body.ownsHome, 8);
  const name = clean(body.name, 80);
  const phone = clean(body.phone, 30);
  const email = clean(body.email, 120).toLowerCase();
  const consent = body.consent === true || body.consent === "true" || body.consent === "on";
  const honeypot = clean(body.companyWebsite, 80);

  if (honeypot) return { error: "Unable to submit this request." };
  if (!isTexasZip(zip)) return { error: "Enter a 5-digit Texas ZIP code." };
  if (!ISSUE_TYPES.has(issueType)) return { error: "Choose the foundation issue." };
  if (!PROPERTY_TYPES.has(propertyType)) return { error: "Choose a property type." };
  if (!TIMELINES.has(timeline)) return { error: "Choose a timeline." };
  if (!OWNERSHIP.has(ownsHome)) return { error: "Tell us whether you own the home." };
  if (name.length < 2) return { error: "Enter your name." };
  if (!validPhone(phone)) return { error: "Enter a 10-digit phone number." };
  if (!validEmail(email)) return { error: "Enter a valid email address." };
  if (!consent) return { error: "Consent is required before we can send your request." };

  return {
    lead: {
      kind: "homeowner" as const,
      zip,
      issueType,
      propertyType,
      timeline,
      ownsHome,
      name,
      phone,
      email,
      company: null,
      serviceArea: null,
      message: null,
      pageUrl: pageUrl(body.pageUrl),
      citySlug: citySlug(body.citySlug),
      consentVersion: CONSENT_VERSION,
      consentText: HOMEOWNER_CONSENT,
    },
  };
}

export function parseContractor(body: Record<string, unknown>) {
  const name = clean(body.name, 80);
  const company = clean(body.company, 120);
  const phone = clean(body.phone, 30);
  const email = clean(body.email, 120).toLowerCase();
  const serviceArea = clean(body.serviceArea, 160);
  const message = clean(body.message, 1000);
  const consent = body.consent === true || body.consent === "true" || body.consent === "on";
  const honeypot = clean(body.companyWebsite, 80);
  if (honeypot) return { error: "Unable to submit this request." };
  if (name.length < 2) return { error: "Enter your name." };
  if (company.length < 2) return { error: "Enter your company name." };
  if (!validPhone(phone)) return { error: "Enter a 10-digit phone number." };
  if (!validEmail(email)) return { error: "Enter a valid email address." };
  if (serviceArea.length < 2) return { error: "Enter the areas you serve." };
  if (!consent) return { error: "Consent is required before we can send your request." };
  return {
    lead: {
      kind: "contractor" as const,
      zip: null,
      issueType: null,
      propertyType: null,
      timeline: null,
      ownsHome: null,
      name,
      phone,
      email,
      company,
      serviceArea,
      message: message || null,
      pageUrl: pageUrl(body.pageUrl),
      citySlug: null,
      consentVersion: CONSENT_VERSION,
      consentText: CONTRACTOR_CONSENT,
    },
  };
}

export function parseContact(body: Record<string, unknown>) {
  const name = clean(body.name, 80);
  const phone = clean(body.phone, 30);
  const email = clean(body.email, 120).toLowerCase();
  const message = clean(body.message, 1000);
  const consent = body.consent === true || body.consent === "true" || body.consent === "on";
  const honeypot = clean(body.companyWebsite, 80);
  if (honeypot) return { error: "Unable to submit this request." };
  if (name.length < 2) return { error: "Enter your name." };
  if (phone && !validPhone(phone)) return { error: "Enter a 10-digit phone number." };
  if (!validEmail(email)) return { error: "Enter a valid email address." };
  if (message.length < 8) return { error: "Enter a short message." };
  if (!consent) return { error: "Consent is required before we can send your message." };
  return {
    lead: {
      kind: "contact" as const,
      zip: null,
      issueType: null,
      propertyType: null,
      timeline: null,
      ownsHome: null,
      name,
      phone: phone || null,
      email,
      company: null,
      serviceArea: null,
      message,
      pageUrl: pageUrl(body.pageUrl),
      citySlug: null,
      consentVersion: CONSENT_VERSION,
      consentText: CONTACT_CONSENT,
    },
  };
}

type LeadInput = {
  kind: LeadKind;
  zip: string | null;
  issueType: string | null;
  propertyType: string | null;
  timeline: string | null;
  ownsHome: string | null;
  name: string;
  phone: string | null;
  email: string;
  company: string | null;
  serviceArea: string | null;
  message: string | null;
  pageUrl: string;
  citySlug: string | null;
  consentVersion: string;
  consentText: string;
};

function webhookUrl(): string | null {
  const raw = process.env.LEAD_WEBHOOK_URL?.trim() ?? "";
  if (!raw) return null;
  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    return null;
  }
  if (parsed.protocol !== "https:") return null;
  const host = parsed.hostname.toLowerCase();
  if (host === "localhost" || host.endsWith(".local") || host === "127.0.0.1") return null;
  return parsed.toString();
}

async function postWebhook(lead: StoredLead): Promise<string> {
  const url = webhookUrl();
  if (!url) return process.env.LEAD_WEBHOOK_URL?.trim() ? "invalid_url" : "skipped";
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        id: lead.id,
        createdAt: lead.created_at,
        kind: lead.kind,
        zip: lead.zip,
        issueType: lead.issue_type,
        propertyType: lead.property_type,
        timeline: lead.timeline,
        ownsHome: lead.owns_home,
        name: lead.name,
        phone: lead.phone,
        email: lead.email,
        company: lead.company,
        serviceArea: lead.service_area,
        message: lead.message,
        pageUrl: lead.page_url,
        citySlug: lead.city_slug,
        consentVersion: lead.consent_version,
        consentText: lead.consent_text,
        source: "fixtexasfoundations.com",
      }),
      signal: controller.signal,
    });
    return response.ok ? "sent" : `http_${response.status}`;
  } catch {
    return "failed";
  } finally {
    clearTimeout(timer);
  }
}

export async function saveLead(input: LeadInput, userAgent: string | null): Promise<StoredLead> {
  const id = randomUUID();
  const rows = await sql<StoredLead>(
    `insert into leads (
      id, kind, zip, issue_type, property_type, timeline, owns_home, name, phone, email,
      company, service_area, message, page_url, city_slug, consent_version, consent_text,
      consent_accepted, webhook_status, user_agent
    ) values (
      $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,true,'pending',$18
    ) returning id, created_at, kind, zip, issue_type, property_type, timeline, owns_home,
      name, phone, email, company, service_area, message, page_url, city_slug,
      consent_version, consent_text, webhook_status`,
    [
      id,
      input.kind,
      input.zip,
      input.issueType,
      input.propertyType,
      input.timeline,
      input.ownsHome,
      input.name,
      input.phone,
      input.email,
      input.company,
      input.serviceArea,
      input.message,
      input.pageUrl,
      input.citySlug,
      input.consentVersion,
      input.consentText,
      userAgent?.slice(0, 240) ?? null,
    ],
  );
  const lead = rows[0];
  const webhookStatus = await postWebhook(lead);
  await sql("update leads set webhook_status = $1 where id = $2", [webhookStatus, id]);
  return { ...lead, webhook_status: webhookStatus };
}

export async function listLeads(): Promise<StoredLead[]> {
  return sql<StoredLead>(
    `select id, created_at, kind, zip, issue_type, property_type, timeline, owns_home,
      name, phone, email, company, service_area, message, page_url, city_slug,
      consent_version, consent_text, webhook_status
     from leads order by created_at desc limit 500`,
  );
}

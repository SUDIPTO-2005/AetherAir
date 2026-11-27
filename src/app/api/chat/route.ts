import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAiAdvisorResponse } from "@/server/ai-provider";
import { checkRateLimit } from "@/server/rate-limiter";
import { getFallbackDemoData } from "@/server/demo-data";
import { AirQualitySnapshot, UserLifestyleProfile } from "@/lib/types";
import { logger } from "@/lib/logger";

const MAX_BODY_BYTES = 50 * 1024; // 50 KB

/**
 * Minimal Zod schema for validating an incoming AirQualitySnapshot shape.
 * Full runtime validation protects against malformed client payloads.
 */
const AirQualityPayloadSchema = z.object({
  aqi: z.number(),
  category: z.string(),
  standard: z.string(),
  pollutants: z.record(z.string(), z.unknown()),
  weather: z.record(z.string(), z.unknown()),
  hourly: z.array(z.unknown()).default([]),
  location: z.object({
    name: z.string(),
    latitude: z.number(),
    longitude: z.number(),
  }),
  dataSource: z.string().default("demo"),
  updatedAt: z.string().default(new Date().toISOString()),
  isWinterSmogActive: z.boolean().default(false),
});

const ChatPayloadSchema = z
  .object({
    message: z.string().max(1000).optional(),
    airQuality: z.record(z.string(), z.unknown()).optional(),
    profile: z.record(z.string(), z.unknown()).optional(),
  })
  .strict();

/**
 * Safely parses the client-supplied airQuality payload with Zod validation.
 * Returns a validated AirQualitySnapshot or a clearly-labeled demo fallback.
 */
function parseAirQualityPayload(raw: Record<string, unknown> | undefined): AirQualitySnapshot {
  if (!raw) return getFallbackDemoData();

  const result = AirQualityPayloadSchema.safeParse(raw);
  if (result.success) {
    return result.data as unknown as AirQualitySnapshot;
  }

  return getFallbackDemoData();
}

export async function POST(request: NextRequest) {
  const clientIp = request.headers.get("x-forwarded-for") || "local_client";
  const rateLimit = checkRateLimit(`chat_${clientIp}`, 30, 60000);

  if (!rateLimit.success) {
    return NextResponse.json(
      { error: "Too many AI requests. Please slow down." },
      {
        status: 429,
        headers: { "Retry-After": String(rateLimit.resetSeconds) },
      }
    );
  }

  // Request size limit check
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: "Request payload too large (maximum 50KB permitted)." },
      { status: 413 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON format." }, { status: 400 });
  }

  const parsed = ChatPayloadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid chat payload parameters." }, { status: 400 });
  }

  try {
    const { message, airQuality, profile } = parsed.data;

    const safeAQ = parseAirQualityPayload(airQuality);

    const response = await getAiAdvisorResponse({
      userQuestion: message,
      airQuality: safeAQ,
      profile: (profile as Partial<UserLifestyleProfile>) || {},
    });

    return NextResponse.json({ success: true, data: response });
  } catch (err: unknown) {
    logger.error("AI Chat route error:", err instanceof Error ? err.message : "Unknown error");
    return NextResponse.json({ error: "AI Assistant temporarily unavailable." }, { status: 502 });
  }
}

export async function GET() {
  return NextResponse.json({ error: "Method not allowed. Use POST." }, { status: 405 });
}

/**
 * LLM client wrapper — single entry point for all LLM calls.
 *
 * Every state in the system calls through here. Keeps API interaction
 * in one place for logging, model switching, and token tracking.
 */

import OpenAI from "openai";
import {
  DEFAULT_MODEL,
  TEACHING_TEMPERATURE,
  EVALUATION_TEMPERATURE,
  STRUCTURED_TEMPERATURE,
  TEACHING_MAX_TOKENS,
  EVALUATION_MAX_TOKENS,
  STRUCTURED_MAX_TOKENS,
} from "./config";

let client: OpenAI | null = null;

function getClient(): OpenAI {
  if (!client) {
    const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
    if (!apiKey) {
      throw new Error(
        "VITE_OPENAI_API_KEY is not set. Add it to .env.local.",
      );
    }
    const isNative = window.location.protocol === "capacitor:";
    const baseURL = isNative
      ? "https://api.openai.com/v1"
      : `${window.location.origin}/api/openai/v1`;
    client = new OpenAI({
      apiKey,
      baseURL,
      dangerouslyAllowBrowser: true,
    });
  }
  return client;
}

export function resetClient(): void {
  client = null;
}

function sanitiseOutput(text: string): string {
  return text.replace(/\u2014/g, ", ").replace(/\u2013/g, ", ");
}

export async function callLlm(
  systemPrompt: string,
  userMessage: string,
  opts?: {
    model?: string;
    temperature?: number;
    maxTokens?: number;
    conversationHistory?: Array<{ role: "user" | "assistant"; content: string }>;
  },
): Promise<string> {
  const model = opts?.model ?? DEFAULT_MODEL;
  const temperature = opts?.temperature ?? TEACHING_TEMPERATURE;
  const maxTokens = opts?.maxTokens ?? TEACHING_MAX_TOKENS;

  const messages: Array<{ role: "system" | "user" | "assistant"; content: string }> = [
    { role: "system", content: systemPrompt },
  ];

  if (opts?.conversationHistory) {
    messages.push(...opts.conversationHistory);
  }

  messages.push({ role: "user", content: userMessage });

  const api = getClient();
  const response = await api.chat.completions.create({
    model,
    messages,
    temperature,
    max_tokens: maxTokens,
  });

  const result = response.choices[0]?.message?.content ?? "";
  return sanitiseOutput(result);
}

export async function callLlmStructured(
  systemPrompt: string,
  userMessage: string,
  opts?: {
    model?: string;
    temperature?: number;
    maxTokens?: number;
  },
): Promise<Record<string, unknown>> {
  const temperature = opts?.temperature ?? STRUCTURED_TEMPERATURE;
  const maxTokens = opts?.maxTokens ?? STRUCTURED_MAX_TOKENS;

  const raw = await callLlm(systemPrompt, userMessage, {
    model: opts?.model,
    temperature,
    maxTokens,
  });

  let cleaned = raw.trim();
  if (cleaned.startsWith("```json")) cleaned = cleaned.slice(7);
  if (cleaned.startsWith("```")) cleaned = cleaned.slice(3);
  if (cleaned.endsWith("```")) cleaned = cleaned.slice(0, -3);
  cleaned = cleaned.trim();

  try {
    return JSON.parse(cleaned);
  } catch (e) {
    console.error("Failed to parse LLM JSON response:", e);
    console.error("Raw response:", raw);
    throw new Error(`LLM did not return valid JSON: ${e}`);
  }
}

export async function callLlmEvaluation(
  systemPrompt: string,
  userMessage: string,
  opts?: {
    model?: string;
    temperature?: number;
    maxTokens?: number;
  },
): Promise<Record<string, unknown>> {
  return callLlmStructured(systemPrompt, userMessage, {
    model: opts?.model,
    temperature: opts?.temperature ?? EVALUATION_TEMPERATURE,
    maxTokens: opts?.maxTokens ?? EVALUATION_MAX_TOKENS,
  });
}

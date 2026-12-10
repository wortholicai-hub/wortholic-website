import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

/**
 * Crawlers that power generative answer engines. Listing them explicitly is a
 * deliberate signal: the default "*" rule already allows them, but an explicit
 * Allow removes any ambiguity and documents the intent for whoever edits this
 * next. If you ever want to opt out of model *training* while staying eligible
 * for *citations*, disallow GPTBot / CCBot / Google-Extended but keep
 * OAI-SearchBot, ChatGPT-User, Claude-SearchBot and PerplexityBot allowed.
 */
const aiCrawlers = [
  // OpenAI
  "GPTBot", // training
  "OAI-SearchBot", // ChatGPT search index -> citations
  "ChatGPT-User", // user-initiated fetch during a chat
  // Anthropic
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  // Google (Gemini / AI Overviews grounding)
  "Google-Extended",
  // Perplexity
  "PerplexityBot",
  "Perplexity-User",
  // Microsoft Copilot
  "bingbot",
  // Apple Intelligence
  "Applebot",
  "Applebot-Extended",
  // Common Crawl — feeds many open models
  "CCBot",
  // Others
  "Meta-ExternalAgent",
  "Amazonbot",
  "DuckAssistBot",
  "cohere-ai",
  "YouBot",
];

export default function robots(): MetadataRoute.Robots {
  const disallow = ["/api/", "/error"];

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow,
      },
      ...aiCrawlers.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow,
      })),
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}

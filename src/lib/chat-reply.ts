import { FAQ_CONTENT } from "@/data/landing";

const FALLBACK_REPLY =
  "Thanks for asking! Pick one of the quick questions above, check the FAQ & Pricing sections, or email us at support@ordexe.app.";

export function getAssistantReply(query: string): string {
  const normalized = query.toLowerCase();
  const match = FAQ_CONTENT.items.find((item) =>
    item.keywords.some((keyword) => normalized.includes(keyword)),
  );
  return match ? match.answer : FALLBACK_REPLY;
}

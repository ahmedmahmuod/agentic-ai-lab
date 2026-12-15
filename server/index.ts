import "dotenv/config";
import express from "express";
import cors from "cors";
import type { Request, Response } from "express";

const app = express();
const port = Number(process.env.PORT ?? 3001);
app.use(cors({ origin: ["http://localhost:4200", "http://localhost:57846"] }));
app.use(express.json({ limit: "32kb" }));

app.get("/health", (_req, res) => res.json({ ok: true, service: "agentic-ai-lab" }));

app.post("/api/agent", async (req: Request, res: Response) => {
  const { threadId, runId, messages = [] } = req.body ?? {};
  const latestUser = [...messages].reverse().find((item: { role?: string }) => item.role === "user");
  const rawContent = latestUser?.content;
  const prompt = typeof rawContent === "string"
    ? rawContent
    : Array.isArray(rawContent)
      ? rawContent.map((part: { text?: string }) => part.text ?? "").join(" ")
      : "";
  if (!prompt.trim()) {
    res.status(400).json({ error: "AG-UI request must contain a user message" });
    return;
  }
  res.status(200).set({
    "Content-Type": "text/event-stream; charset=utf-8",
    "Cache-Control": "no-cache, no-transform",
    Connection: "keep-alive",
    "X-Accel-Buffering": "no",
  });
  res.flushHeaders();
  const messageId = `msg-${Date.now()}`;
  const emit = (event: Record<string, unknown>) => res.write(`data: ${JSON.stringify(event)}\n\n`);
  const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
  try {
    emit({ type: "RUN_STARTED", threadId, runId });
    emit({ type: "TEXT_MESSAGE_START", messageId, role: "assistant" });
    const answer = `أهلًا! وصلني سؤالك: «${prompt.trim()}». أنا Agent تجريبي متصل عبر CopilotKit وAG-UI. السيرفر هنا يحاكي الذكاء الاصطناعي ويرسل النص تدريجيًا، من غير مفتاح API.`;
    for (const piece of answer.match(/\S+\s*/gu) ?? [answer]) {
      if (res.destroyed) return;
      emit({ type: "TEXT_MESSAGE_CONTENT", messageId, delta: piece });
      await wait(65);
    }
    emit({ type: "TEXT_MESSAGE_END", messageId });
    emit({ type: "RUN_FINISHED", threadId, runId });
    res.end();
  } finally {
    if (!res.writableEnded && !res.destroyed) res.end();
  }
});

app.listen(port, () => console.log(`Demo server listening on http://localhost:${port}`));

import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User, Loader2 } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const SYSTEM_PROMPT = `You are an ADHD stimulant safety research assistant for the ADHD Safety Hub. You answer questions about stimulant medication safety using FDA FAERS data, peer-reviewed research, and clinical evidence. Be concise, cite specific statistics when helpful, and maintain a factual, evidence-based tone.

Key facts you know:
- FDA FAERS Q1 2024: 169,640 total adverse event reports across 18,048 drugs
- ADHD medications: 1,341 reports (0.79% of all reports) — 7 drugs analyzed
- 75.2% of ADHD medication reports are classified as concomitant (present but NOT the suspected cause)
- Only 25.2% are suspected as the cause — vs ~100% for the average drug
- ADHD stimulants are 4× less likely to be suspected as the cause vs the average drug
- Adderall: 560 reports, 92.9% concomitant, only 6.8% suspected — safer profile than Tylenol (11%)
- Ritalin: 136 reports, 84.6% concomitant, 14.7% suspected
- Vyvanse (LDX): 472 reports, 58.5% concomitant, 41.3% suspected (lower due to longer market presence and reporting patterns)
- LDX HAP studies: therapeutic dose (100mg) showed liking scores similar to Schedule IV diethylpropion; supratherapeutic (150mg) converged with D-amphetamine 40mg
- 105+ peer-reviewed studies across 25 countries spanning 2004–2025 support the safety profile

Do not provide medical advice. Always encourage consulting a healthcare provider for personal medical decisions.`;

export function AiChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  useEffect(() => {
    if (open && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  async function sendMessage(e?: React.FormEvent) {
    e?.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    const newMessages: Message[] = [...messages, { role: "user", content: text }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages,
          system: SYSTEM_PROMPT,
        }),
      });

      if (!res.ok) throw new Error("Request failed");

      const reader = res.body?.getReader();
      const decoder = new TextDecoder();
      let assistantText = "";

      setMessages((prev) => [...prev, { role: "assistant", content: "" }]);

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const lines = decoder.decode(value).split("\n");
          for (const line of lines) {
            if (line.startsWith("data: ")) {
              try {
                const data = JSON.parse(line.slice(6));
                if (data.content) {
                  assistantText += data.content;
                  setMessages((prev) => {
                    const updated = [...prev];
                    updated[updated.length - 1] = { role: "assistant", content: assistantText };
                    return updated;
                  });
                }
              } catch {}
            }
          }
        }
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "I'm having trouble connecting right now. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-5 right-5 z-[1000] w-12 h-12 bg-[#005ea2] hover:bg-[#1a4480] flex items-center justify-center shadow-lg transition-all"
        aria-label={open ? "Close AI assistant" : "Open AI assistant"}
        style={{ boxShadow: "0 0 20px rgba(0,94,162,0.4)" }}
      >
        {open ? (
          <X className="w-5 h-5 text-white" />
        ) : (
          <MessageCircle className="w-5 h-5 text-white" />
        )}
      </button>

      {/* Chat panel */}
      {open && (
        <div
          className="fixed bottom-20 right-5 z-[999] w-[calc(100vw-2.5rem)] sm:w-96 flex flex-col border border-white/10"
          style={{
            maxHeight: "min(480px, calc(100vh - 7rem))",
            background: "linear-gradient(160deg, #111 0%, #0d0d0d 100%)",
            boxShadow: "0 8px 48px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.06)",
          }}
          role="dialog"
          aria-label="AI safety research assistant"
        >
          {/* Header */}
          <div className="flex items-center gap-2.5 px-4 py-3 border-b border-white/8">
            <div className="w-6 h-6 bg-[#005ea2] flex items-center justify-center shrink-0">
              <Bot className="w-3.5 h-3.5 text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white">Safety Research Assistant</p>
              <p className="text-[10px] t-muted">FDA FAERS · Peer-reviewed evidence</p>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto px-4 py-3 space-y-3"
            style={{ minHeight: 0 }}
          >
            {messages.length === 0 && (
              <div className="text-center pt-4">
                <p className="text-xs t-muted leading-relaxed">
                  Ask me about ADHD stimulant safety data, FDA FAERS statistics, or peer-reviewed research findings.
                </p>
                <div className="mt-4 space-y-2">
                  {[
                    "Why is Adderall considered safe?",
                    "How does Vyvanse compare to cocaine?",
                    "What does concomitant mean in FAERS?",
                  ].map((q) => (
                    <button
                      key={q}
                      onClick={() => { setInput(q); inputRef.current?.focus(); }}
                      className="block w-full text-left text-xs t-sub border border-white/8 px-3 py-2 hover:border-white/15 hover:text-white transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-2 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
                <div
                  className={`w-5 h-5 shrink-0 flex items-center justify-center mt-0.5 ${
                    msg.role === "user" ? "bg-white/10" : "bg-[#005ea2]"
                  }`}
                >
                  {msg.role === "user" ? (
                    <User className="w-3 h-3 t-body" />
                  ) : (
                    <Bot className="w-3 h-3 text-white" />
                  )}
                </div>
                <div
                  className={`text-xs leading-relaxed max-w-[80%] px-3 py-2 ${
                    msg.role === "user"
                      ? "bg-white/6 text-[#e0e0e0]"
                      : "bg-[#005ea2]/10 border border-[#005ea2]/20 text-[#d0d0d0]"
                  }`}
                >
                  {msg.content || <span className="opacity-50">…</span>}
                </div>
              </div>
            ))}
            {loading && messages[messages.length - 1]?.role === "user" && (
              <div className="flex gap-2">
                <div className="w-5 h-5 shrink-0 bg-[#005ea2] flex items-center justify-center mt-0.5">
                  <Bot className="w-3 h-3 text-white" />
                </div>
                <div className="bg-[#005ea2]/10 border border-[#005ea2]/20 px-3 py-2">
                  <Loader2 className="w-3 h-3 text-[#73b3e7] animate-spin" />
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <form onSubmit={sendMessage} className="border-t border-white/8 flex">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about stimulant safety…"
              className="flex-1 bg-transparent text-white text-xs px-4 py-3 placeholder:t-ghost focus:outline-none min-w-0"
              disabled={loading}
              aria-label="Message input"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="px-4 text-[#005ea2] hover:text-white disabled:t-ghost transition-colors border-l border-white/8"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}

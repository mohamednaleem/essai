"use client";

import { ArrowUpRight, MessageCircle, Send, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { facilities, project, residences, whatsappHref } from "@/data/project";

const topics = [
  { label: "Apartment types & sizes", answer: residences.map((home) => `${home.bedrooms}: ${home.size}`).join("; ") },
  { label: "Facilities", answer: `${facilities.map((facility) => facility.description).join(" ")} Rooftop gym and party space completion and operating status have not been independently confirmed.` },
  { label: "Location", answer: `${project.address}. ${project.proximity}.` },
  { label: "Contact", answer: `Contact ${project.developer} on ${project.phoneNumbers.map((phone) => phone.display).join(" or ")} or ${project.email}.` },
];

const fallback = "I don't have verified information about that. Please contact the sales team for details.";

function answerQuestion(question: string) {
  const text = question.toLowerCase();
  if (/\b(price|prices|pricing|cost|costs|payment|payments|pay|rent|rental|available|availability|vacan\w*|sold|status|construction|completion|complete|completed|ready|when|discount|installment|instalment)\b|\bhow much\b/.test(text)) return fallback;
  if (/\b(facilit\w*|amenit\w*|feature|features|lift|elevator|parking|park|gate|gates|rooftop|roof|gym|party)\b/.test(text)) return topics[1].answer;
  if (/\b(location|located|address|where|directions|road|mahabage)\b/.test(text)) return topics[2].answer;
  if (/\b(contact|phone|telephone|call|email|whatsapp|sales|number)\b/.test(text)) return topics[3].answer;
  if (/\b(size|sizes|square|sq|feet|foot|bedroom|bedrooms|apartment|apartments|residence|residences|unit|units|type|types|layout|layouts|configuration|configurations)\b/.test(text)) return topics[0].answer;
  return fallback;
}

export default function FaqAssistant() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [exchange, setExchange] = useState<{ question: string; answer: string } | null>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = question.trim();
    if (!text) return;
    setExchange({ question: text, answer: answerQuestion(text) });
    setQuestion("");
  };

  return (
    <div className="faq-assistant">
      {open && (
        <section className="faq-panel" id="faq-panel" aria-label="ESSAI automated assistant">
          <div className="faq-header">
            <div>
              <span>ESSAI / ENQUIRIES</span>
              <h2>How can we help?</h2>
              <p>Automated FAQ assistant</p>
            </div>
            <button type="button" className="faq-close" aria-label="Close assistant" onClick={() => { setOpen(false); launcherRef.current?.focus(); }}>
              <X size={19} aria-hidden="true" />
            </button>
          </div>
          <div className="faq-content">
            <p>Ask about ESSAI or choose a topic below. Please confirm details with the sales team.</p>
            <div className="faq-topics" aria-label="Frequently asked questions">
              {topics.map((topic) => (
                <button key={topic.label} type="button" onClick={() => setExchange({ question: topic.label, answer: topic.answer })}>
                  {topic.label}
                </button>
              ))}
            </div>
            <div className="faq-answer" aria-live="polite" aria-atomic="true">
              {exchange && <><strong>{exchange.question}</strong><p>{exchange.answer}</p></>}
            </div>
            <a href={whatsappHref("Hello, I am interested in ESSAI Apartments. Please share more details about the residences.")} target="_blank" rel="noreferrer">
              Enquire on WhatsApp <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
          <form className="faq-form" onSubmit={submit}>
            <label className="sr-only" htmlFor="faq-question">Ask the assistant</label>
            <input ref={inputRef} id="faq-question" value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Ask a question..." maxLength={300} />
            <button type="submit" aria-label="Send question"><Send size={17} aria-hidden="true" /></button>
          </form>
        </section>
      )}
      <button
        ref={launcherRef}
        className="faq-launcher"
        type="button"
        aria-label={open ? "Close assistant" : "Ask ESSAI"}
        aria-expanded={open}
        aria-controls={open ? "faq-panel" : undefined}
        onClick={() => setOpen((current) => !current)}
      >
        {open ? <X size={19} aria-hidden="true" /> : <MessageCircle size={19} aria-hidden="true" />}
        <span>{open ? "Close assistant" : "Ask ESSAI"}</span>
      </button>
    </div>
  );
}

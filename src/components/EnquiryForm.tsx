"use client";

import { useState } from "react";
import { whatsappLink } from "@/data/site";

export function EnquiryForm({ property, dark = false }: { property?: string; dark?: boolean }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [need, setNeed] = useState(property ? "Site visit" : "Buy a home");
  const [note, setNote] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hi Ajanta Realty, I'm ${name || "interested"}.`,
      property ? `Property: ${property}` : null,
      `Looking to: ${need}`,
      phone ? `My number: ${phone}` : null,
      note ? `Note: ${note}` : null,
    ].filter(Boolean);
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener");
  };

  const field = dark
    ? "w-full border-b border-cream/25 bg-transparent py-3 text-[16px] text-cream placeholder:text-cream/40 outline-none focus:border-cream transition"
    : "w-full border-b border-line bg-transparent py-3 text-[16px] placeholder:text-muted/70 outline-none focus:border-ink transition";

  const options = property
    ? ["Site visit", "Price & negotiation", "Loan help", "Something else"]
    : ["Buy a home", "Rent a home", "Buy or rent an office/shop", "Invest in pre-leased", "Sell my property"];

  return (
    <form onSubmit={submit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className={field} />
        <input
          required
          type="tel"
          inputMode="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone number"
          className={field}
        />
      </div>
      <div>
        <p className={`mb-3 text-[0.85rem] ${dark ? "text-cream/60" : "text-muted"}`}>I want to</p>
        <div className="flex flex-wrap gap-2">
          {options.map((o) => (
            <button
              type="button"
              key={o}
              onClick={() => setNeed(o)}
              className={`rounded-full border px-4 py-2 text-[0.85rem] transition ${
                need === o
                  ? dark
                    ? "border-cream bg-cream text-coal"
                    : "border-ink bg-ink text-paper"
                  : dark
                    ? "border-cream/25 text-cream/80 hover:border-cream/60"
                    : "border-line text-ink/80 hover:border-ink/50"
              }`}
            >
              {o}
            </button>
          ))}
        </div>
      </div>
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        rows={2}
        placeholder="Budget, preferred area, anything we should know"
        className={`${field} resize-none`}
      />
      <button
        type="submit"
        className={`flex w-full items-center justify-center gap-3 rounded-full px-6 py-4 text-[0.95rem] font-semibold transition sm:w-auto ${
          dark ? "bg-cream text-coal hover:bg-white" : "bg-btn text-cream hover:bg-btn-hover"
        }`}
      >
        Send on WhatsApp
        <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M3 8h10M9 4l4 4-4 4" />
        </svg>
      </button>
      <p className={`text-[0.78rem] ${dark ? "text-cream/45" : "text-muted"}`}>
        This opens WhatsApp with your details filled in. Just press send.
      </p>
    </form>
  );
}

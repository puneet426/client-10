"use client";

import { useState } from "react";

const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
const short = (n: number) =>
  n >= 1e7 ? `₹${(n / 1e7).toFixed(2).replace(/\.?0+$/, "")} Cr` : `₹${(n / 1e5).toFixed(1).replace(/\.0$/, "")} L`;

function Slider({
  label,
  value,
  display,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  value: number;
  display: string;
  min: number;
  max: number;
  step: number;
  onChange: (n: number) => void;
}) {
  return (
    <label className="block">
      <div className="flex items-baseline justify-between">
        <span className="text-[0.9rem] text-muted">{label}</span>
        <span className="font-display num text-[1.35rem]">{display}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-4"
        style={{
          background: `linear-gradient(to right, var(--color-maroon) ${((value - min) / (max - min)) * 100}%, var(--color-line) 0)`,
        }}
      />
    </label>
  );
}

export function Calculator() {
  const [mode, setMode] = useState<"emi" | "yield">("emi");
  const [price, setPrice] = useState(8000000);
  const [down, setDown] = useState(20);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);
  const [rent, setRent] = useState(45000);

  const loan = price * (1 - down / 100);
  const r = rate / 12 / 100;
  const n = years * 12;
  const emi = (loan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const totalInterest = emi * n - loan;
  const grossYield = ((rent * 12) / price) * 100;
  const payback = price / (rent * 12);

  return (
    <div className="grid overflow-hidden rounded-[22px] border border-line bg-paper-2/40 sm:rounded-[28px] lg:grid-cols-2">
      <div className="p-6 sm:p-10">
        <div className="inline-flex rounded-full bg-paper-2 p-1">
          {(
            [
              ["emi", "Home loan EMI"],
              ["yield", "Rental return"],
            ] as const
          ).map(([k, l]) => (
            <button
              key={k}
              onClick={() => setMode(k)}
              className={`rounded-full px-5 py-2 text-[0.86rem] font-semibold transition ${
                mode === k ? "bg-ink text-paper" : "text-muted"
              }`}
            >
              {l}
            </button>
          ))}
        </div>

        <div className="mt-8 space-y-8 sm:mt-10 sm:space-y-9">
          <Slider label="Property price" value={price} display={short(price)} min={1000000} max={30000000} step={100000} onChange={setPrice} />
          {mode === "emi" ? (
            <>
              <Slider label="Down payment" value={down} display={`${down}%`} min={10} max={60} step={5} onChange={setDown} />
              <Slider label="Interest rate" value={rate} display={`${rate.toFixed(2)}%`} min={7} max={12} step={0.05} onChange={setRate} />
              <Slider label="Loan tenure" value={years} display={`${years} years`} min={5} max={30} step={1} onChange={setYears} />
            </>
          ) : (
            <Slider label="Monthly rent" value={rent} display={inr(rent)} min={5000} max={300000} step={1000} onChange={setRent} />
          )}
        </div>
      </div>

      <div className="relative flex flex-col justify-between bg-maroon-deep p-6 text-cream sm:p-10">
        {mode === "emi" ? (
          <>
            <div>
              <p className="eyebrow text-cream/60">Your monthly EMI</p>
              <p className="font-display num mt-4 text-[clamp(3rem,6vw,4.8rem)] leading-none">{inr(emi)}</p>
            </div>
            <dl className="mt-12 grid grid-cols-2 gap-y-6 border-t border-cream/15 pt-6 text-[0.9rem]">
              <dt className="text-cream/60">Loan amount</dt>
              <dd className="num text-right">{inr(loan)}</dd>
              <dt className="text-cream/60">Paid upfront</dt>
              <dd className="num text-right">{inr(price - loan)}</dd>
              <dt className="text-cream/60">Total interest</dt>
              <dd className="num text-right">{inr(totalInterest)}</dd>
            </dl>
          </>
        ) : (
          <>
            <div>
              <p className="eyebrow text-cream/60">Gross rental return</p>
              <p className="font-display num mt-4 text-[clamp(3rem,6vw,4.8rem)] leading-none">
                {grossYield.toFixed(2)}%
              </p>
              <p className="mt-4 max-w-sm text-[0.92rem] text-cream/70">
                Most pre-leased shops and offices in Vadodara return 5 to 8% a year before tax.
              </p>
            </div>
            <dl className="mt-12 grid grid-cols-2 gap-y-6 border-t border-cream/15 pt-6 text-[0.9rem]">
              <dt className="text-cream/60">Rent per year</dt>
              <dd className="num text-right">{inr(rent * 12)}</dd>
              <dt className="text-cream/60">Price recovered in</dt>
              <dd className="num text-right">{payback.toFixed(1)} years</dd>
            </dl>
          </>
        )}
        <p className="mt-8 text-[0.75rem] text-cream/45">
          Estimates only. Your bank will confirm the final rate and eligibility.
        </p>
      </div>
    </div>
  );
}

"use client";

import * as React from "react";
import { MapPin, Phone, Clock, Navigation, Search } from "lucide-react";
import { cn } from "@/lib/utils";

type Branch = {
  id: string;
  name: string;
  address: string;
  phone: string;
  hours: string;
  city: string;
  lat: number;
  lng: number;
  accent: string;
};

const BRANCHES: Branch[] = [
  {
    id: "br1",
    name: "شعبه ولیعصر",
    address: "تهران، خیابان ولیعصر، بالاتر از میدان ونک، پاساژ لوکس بیوتی، طبقه ۲",
    phone: "021-12345678",
    hours: "شنبه تا پنجشنبه، ۱۰ تا ۲۲",
    city: "تهران",
    lat: 35.7575,
    lng: 51.41,
    accent: "#ff4f87",
  },
  {
    id: "br2",
    name: "شعبه اصفهان",
    address: "اصفهان، خیابان چهارباغ بالا، نزدیک سی‌وسه‌پل، مجتمع تجاری پارک",
    phone: "031-12345678",
    hours: "شنبه تا پنجشنبه، ۱۰ تا ۲۱",
    city: "اصفهان",
    lat: 32.6394,
    lng: 51.6692,
    accent: "#b95cff",
  },
  {
    id: "br3",
    name: "شعبه شیراز",
    address: "شیراز، خیابان زند، روبروی شهرداری، مرکز خرید ستاره",
    phone: "071-12345678",
    hours: "شنبه تا پنجشنبه، ۱۰ تا ۲۱",
    city: "شیراز",
    lat: 29.6104,
    lng: 52.5311,
    accent: "#ffd85c",
  },
  {
    id: "br4",
    name: "شعبه مشهد",
    address: "مشهد، بلوار وکیل‌آباد، نزدیک هتل قصر، پلازا خرید",
    phone: "051-12345678",
    hours: "شنبه تا پنجشنبه، ۱۰ تا ۲۲",
    city: "مشهد",
    lat: 36.3158,
    lng: 59.5267,
    accent: "#00e5ff",
  },
];

export function StoreLocator() {
  const [search, setSearch] = React.useState("");
  const [selected, setSelected] = React.useState<string | null>("br1");

  const filtered = BRANCHES.filter(
    (b) =>
      b.city.toLowerCase().includes(search.toLowerCase()) ||
      b.name.toLowerCase().includes(search.toLowerCase()) ||
      b.address.toLowerCase().includes(search.toLowerCase())
  );

  const selectedBranch = BRANCHES.find((b) => b.id === selected);

  return (
    <section className="relative mx-auto w-[92%] max-w-[1440px] py-12 sm:py-16">
      {/* Header */}
      <div className="mb-8 flex flex-col items-center gap-3 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-pink/30 bg-pink/10 px-3 py-1 text-xs font-medium text-pink-light">
          <MapPin className="h-3.5 w-3.5" />
          شعب فروشگاه
        </span>
        <h2
          className="text-2xl font-bold text-white sm:text-3xl"
          style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
        >
          نزدیک‌ترین شعبه را پیدا کنید
        </h2>
        <p className="text-sm text-foreground/60">
          محصولات اورجینال شنل را از نزدیک لمس کنید
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Map placeholder */}
        <div className="relative h-64 overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.03] lg:h-auto">
          {/* Stylized map */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 30% 40%, rgba(255,79,135,0.15) 0%, transparent 40%), radial-gradient(circle at 70% 60%, rgba(185,92,255,0.15) 0%, transparent 40%), radial-gradient(circle at 50% 80%, rgba(0,201,255,0.10) 0%, transparent 40%), #0D0E1B",
            }}
          >
            {/* Grid lines */}
            <svg className="absolute inset-0 h-full w-full opacity-20" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>

            {/* Branch pins */}
            {BRANCHES.map((b, i) => {
              const isActive = selected === b.id;
              return (
                <button
                  key={b.id}
                  onClick={() => setSelected(b.id)}
                  className="absolute -translate-x-1/2 -translate-y-1/2 transition-all"
                  style={{
                    left: `${20 + i * 20}%`,
                    top: `${30 + (i % 2) * 30}%`,
                  }}
                  aria-label={b.name}
                >
                  <span
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-full border-2 transition-all",
                      isActive ? "scale-125" : "hover:scale-110"
                    )}
                    style={{
                      background: isActive ? b.accent : `${b.accent}88`,
                      borderColor: isActive ? "#fff" : b.accent,
                      boxShadow: isActive
                        ? `0 0 20px ${b.accent}`
                        : `0 0 10px ${b.accent}66`,
                    }}
                  >
                    <MapPin className="h-4 w-4 text-white" />
                  </span>
                  {isActive && (
                    <span
                      className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 animate-ping rounded-full"
                      style={{ background: b.accent }}
                    />
                  )}
                </button>
              );
            })}

            {/* Selected branch label */}
            {selectedBranch && (
              <div
                className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-black/70 px-4 py-2 text-center backdrop-blur-md"
              >
                <p className="text-xs font-bold text-white">
                  {selectedBranch.name}
                </p>
                <p className="text-[10px] text-foreground/60">
                  {selectedBranch.city}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Branch list */}
        <div className="space-y-3">
          {/* Search */}
          <div className="relative">
            <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/40" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="جستجوی شهر یا شعبه..."
              className="h-11 w-full rounded-full border border-white/10 bg-white/5 pr-10 pl-4 text-sm text-foreground placeholder:text-foreground/40 focus:border-pink/50 focus:outline-none focus:ring-2 focus:ring-pink/30"
            />
          </div>

          {/* List */}
          <div className="max-h-80 space-y-2 overflow-y-auto pr-1">
            {filtered.length === 0 && (
              <p className="py-8 text-center text-sm text-foreground/50">
                شعبه‌ای یافت نشد
              </p>
            )}
            {filtered.map((b) => {
              const isActive = selected === b.id;
              return (
                <button
                  key={b.id}
                  onClick={() => setSelected(b.id)}
                  className={cn(
                    "block w-full rounded-2xl border p-4 text-right transition-all",
                    isActive
                      ? "border-pink/40 bg-pink/5 neon-pink"
                      : "border-white/8 bg-white/[0.03] hover:border-white/15"
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span
                          className="flex h-7 w-7 items-center justify-center rounded-lg"
                          style={{
                            background: `${b.accent}1a`,
                            border: `1px solid ${b.accent}44`,
                          }}
                        >
                          <MapPin className="h-3.5 w-3.5" style={{ color: b.accent }} />
                        </span>
                        <h3 className="text-sm font-bold text-white">{b.name}</h3>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-foreground/65">
                        {b.address}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] text-foreground/55">
                        <span className="flex items-center gap-1">
                          <Phone className="h-3 w-3" style={{ color: b.accent }} />
                          <span dir="ltr">{b.phone}</span>
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" style={{ color: b.accent }} />
                          {b.hours}
                        </span>
                      </div>
                    </div>
                  </div>
                  {isActive && (
                    <a
                      href={`https://maps.google.com/?q=${b.lat},${b.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 flex items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/5 py-2 text-xs font-medium text-white transition-all hover:bg-white/10"
                    >
                      <Navigation className="h-3.5 w-3.5 text-pink-light" />
                      مسیریابی
                    </a>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import {
  X,
  User,
  Package,
  MapPin,
  Award,
  Star,
  Truck,
  CheckCircle2,
  Clock,
  Plus,
  Trash2,
  Edit2,
  Gift,
} from "lucide-react";
import { useAccount, useOrders, type Order, type UserProfile } from "@/lib/account-store";
import { useUI } from "@/lib/ui-store";
import { formatToman } from "@/lib/format";
import { cn } from "@/lib/utils";
import { CCLogo } from "@/components/ui-custom/cc-logo";

type Tab = "profile" | "orders" | "addresses" | "rewards";

const TABS: { id: Tab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "profile", label: "پروفایل", icon: User },
  { id: "orders", label: "سفارشات", icon: Package },
  { id: "addresses", label: "آدرس‌ها", icon: MapPin },
  { id: "rewards", label: "باشگاه", icon: Award },
];

const STATUS_MAP: Record<Order["status"], { label: string; color: string; icon: React.ComponentType<{ className?: string }> }> = {
  processing: { label: "در حال پردازش", color: "#ffd85c", icon: Clock },
  shipped: { label: "ارسال شده", color: "#00cfff", icon: Truck },
  delivered: { label: "تحویل شده", color: "#25D366", icon: CheckCircle2 },
};

export function AccountDashboard() {
  const { isDashboardOpen, closeDashboard } = useUI();
  const { profile, updateProfile, addresses, addAddress, removeAddress, setDefaultAddress } =
    useAccount();
  const { orders } = useOrders();
  const [mounted, setMounted] = React.useState(false);
  const [tab, setTab] = React.useState<Tab>("profile");

  React.useEffect(() => setMounted(true), []);

  React.useEffect(() => {
    if (!isDashboardOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDashboard();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isDashboardOpen, closeDashboard]);

  if (!mounted) return null;

  const tierColor =
    profile.tier === "platinum"
      ? "#b95cff"
      : profile.tier === "gold"
      ? "#ffd85c"
      : "#a8a5b2";
  const tierName =
    profile.tier === "platinum"
      ? "پلاتینیوم"
      : profile.tier === "gold"
      ? "طلایی"
      : "نقره‌ای";

  return createPortal(
    <div
      className={cn(
        "fixed inset-0 z-[85] flex items-start justify-center p-4 pt-[4vh] transition-all duration-300",
        isDashboardOpen ? "visible opacity-100" : "invisible opacity-0"
      )}
      aria-hidden={!isDashboardOpen}
    >
      <div
        onClick={() => closeDashboard()}
        className="absolute inset-0 bg-black/70 backdrop-blur-md"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="حساب کاربری"
        className={cn(
          "relative z-10 w-full max-w-3xl overflow-hidden rounded-[28px] transition-all duration-300",
          isDashboardOpen ? "scale-100 opacity-100" : "scale-95 opacity-0"
        )}
        style={{
          background: "rgba(13, 14, 27, 0.97)",
          backdropFilter: "blur(28px) saturate(160%)",
          border: "1px solid rgba(255, 255, 255, 0.14)",
          boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
        }}
      >
        {/* Header */}
        <div className="relative flex items-center gap-4 border-b border-white/10 bg-gradient-to-l from-pink/15 to-purple/15 px-5 py-4">
          <span
            className="flex h-14 w-14 items-center justify-center rounded-2xl text-2xl font-bold text-white"
            style={{ background: `linear-gradient(135deg, ${tierColor}, ${tierColor}88)` }}
          >
            {profile.name.charAt(0) || "C"}
          </span>
          <div className="flex-1">
            <h3
              className="text-lg font-bold text-white"
              style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
            >
              {profile.name}
            </h3>
            <div className="flex items-center gap-2 text-xs text-foreground/60">
              <span
                className="flex items-center gap-1 rounded-full px-2 py-0.5 font-medium"
                style={{ background: `${tierColor}22`, color: tierColor }}
              >
                <Award className="h-3 w-3" />
                {tierName}
              </span>
              <span>{new Intl.NumberFormat("fa-IR").format(profile.points)} امتیاز</span>
            </div>
          </div>
          <button
            onClick={() => closeDashboard()}
            aria-label="بستن"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-foreground/70 transition-all hover:bg-white/10 hover:text-pink-light"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="no-scrollbar flex gap-1 overflow-x-auto border-b border-white/10 px-3 py-2">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={cn(
                  "flex shrink-0 items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium transition-all",
                  active
                    ? "bg-gradient-to-l from-pink to-purple text-white neon-pink"
                    : "text-foreground/60 hover:bg-white/5 hover:text-white"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="max-h-[60vh] overflow-y-auto p-5">
          {tab === "profile" && (
            <ProfileTab
              profile={profile}
              updateProfile={updateProfile}
            />
          )}
          {tab === "orders" && <OrdersTab orders={orders} />}
          {tab === "addresses" && (
            <AddressesTab
              addresses={addresses}
              addAddress={addAddress}
              removeAddress={removeAddress}
              setDefaultAddress={setDefaultAddress}
            />
          )}
          {tab === "rewards" && <RewardsTab points={profile.points} tier={profile.tier} />}
        </div>
      </div>
    </div>,
    document.body
  );
}

function ProfileTab({
  profile,
  updateProfile,
}: {
  profile: UserProfile;
  updateProfile: (p: Partial<UserProfile>) => void;
}) {
  const [editing, setEditing] = React.useState(false);
  const [form, setForm] = React.useState(profile);

  const save = () => {
    updateProfile(form);
    setEditing(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-bold text-white">اطلاعات حساب</h4>
        <button
          onClick={() => {
            if (editing) save();
            else setEditing(true);
          }}
          className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-foreground/80 transition-all hover:border-pink/40 hover:bg-pink/10 hover:text-pink-light"
        >
          <Edit2 className="h-3 w-3" />
          {editing ? "ذخیره" : "ویرایش"}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {[
          { key: "name", label: "نام", dir: "rtl" },
          { key: "email", label: "ایمیل", dir: "ltr" },
          { key: "phone", label: "موبایل", dir: "ltr" },
        ].map((f) => (
          <div key={f.key}>
            <label className="mb-1.5 block text-xs font-medium text-foreground/60">
              {f.label}
            </label>
            <input
              value={(form as any)[f.key]}
              onChange={(e) =>
                setForm({ ...form, [f.key]: e.target.value })
              }
              disabled={!editing}
              dir={f.dir as any}
              className="h-11 w-full rounded-2xl border border-white/10 bg-white/5 px-4 text-sm text-foreground disabled:opacity-60 focus:border-pink/50 focus:outline-none focus:ring-2 focus:ring-pink/30"
            />
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 pt-2">
        <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-3 text-center">
          <p className="text-xl font-bold text-gold" style={{ color: "#ffd85c" }}>
            {new Intl.NumberFormat("fa-IR").format(profile.points)}
          </p>
          <p className="text-[10px] text-foreground/55">امتیاز</p>
        </div>
        <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-3 text-center">
          <p className="text-xl font-bold text-pink-light">۰</p>
          <p className="text-[10px] text-foreground/55">سفارش</p>
        </div>
        <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-3 text-center">
          <p className="text-xl font-bold text-purple" style={{ color: "#b95cff" }}>
            ۰
          </p>
          <p className="text-[10px] text-foreground/55">علاقه‌مندی</p>
        </div>
      </div>
    </div>
  );
}

function OrdersTab({ orders }: { orders: Order[] }) {
  if (orders.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 py-12 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/5">
          <Package className="h-9 w-9 text-foreground/30" />
        </div>
        <p className="text-sm font-bold text-white">سفارشی ثبت نشده است</p>
        <p className="text-xs text-foreground/55">
          خریدهای شما در اینجا نمایش داده می‌شود
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {orders.map((o) => {
        const status = STATUS_MAP[o.status];
        const StatusIcon = status.icon;
        return (
          <div
            key={o.id}
            className="rounded-2xl border border-white/8 bg-white/[0.03] p-4"
          >
            <div className="mb-3 flex items-center justify-between">
              <div>
                <p className="text-xs text-foreground/50">{o.date}</p>
                <p
                  className="text-sm font-bold tracking-wider text-white"
                  dir="ltr"
                >
                  {o.id}
                </p>
              </div>
              <span
                className="flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold"
                style={{ background: `${status.color}22`, color: status.color }}
              >
                <StatusIcon className="h-3 w-3" />
                {status.label}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {o.items.slice(0, 4).map((it, i) => (
                <div
                  key={i}
                  className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg"
                  style={{ background: it.accent + "18" }}
                  title={it.name}
                >
                  {it.image ? (
                    <img
                      src={it.image}
                      alt={it.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="text-lg">{it.emoji}</span>
                  )}
                </div>
              ))}
              {o.items.length > 4 && (
                <span className="text-[10px] text-foreground/50">
                  +{new Intl.NumberFormat("fa-IR").format(o.items.length - 4)}
                </span>
              )}
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-white/8 pt-2">
              <span className="text-xs text-foreground/55">
                {new Intl.NumberFormat("fa-IR").format(
                  o.items.reduce((a, i) => a + i.quantity, 0)
                )}{" "}
                کالا
              </span>
              <span className="text-sm font-bold text-pink-light">
                {formatToman(o.total)}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function AddressesTab({
  addresses,
  addAddress,
  removeAddress,
  setDefaultAddress,
}: {
  addresses: ReturnType<typeof useAccount.getState>["addresses"];
  addAddress: (a: any) => void;
  removeAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
}) {
  const [showForm, setShowForm] = React.useState(false);
  const [form, setForm] = React.useState({
    recipient: "",
    phone: "",
    full: "",
    city: "",
    postalCode: "",
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.recipient || !form.full) return;
    addAddress({
      id: "addr" + Date.now(),
      label: form.city || "آدرس",
      ...form,
      isDefault: addresses.length === 0,
    });
    setForm({ recipient: "", phone: "", full: "", city: "", postalCode: "" });
    setShowForm(false);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-bold text-white">آدرس‌های من</h4>
        <button
          onClick={() => setShowForm((v) => !v)}
          className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-foreground/80 transition-all hover:border-pink/40 hover:bg-pink/10 hover:text-pink-light"
        >
          <Plus className="h-3 w-3" />
          افزودن آدرس
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={submit}
          className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input
              value={form.recipient}
              onChange={(e) => setForm({ ...form, recipient: e.target.value })}
              placeholder="نام گیرنده"
              className="h-10 rounded-xl border border-white/10 bg-white/5 px-3 text-xs text-foreground placeholder:text-foreground/40 focus:border-pink/50 focus:outline-none focus:ring-2 focus:ring-pink/30"
            />
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="شماره تماس"
              dir="ltr"
              className="h-10 rounded-xl border border-white/10 bg-white/5 px-3 text-xs text-foreground placeholder:text-foreground/40 focus:border-pink/50 focus:outline-none focus:ring-2 focus:ring-pink/30"
            />
          </div>
          <input
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            placeholder="شهر"
            className="h-10 w-full rounded-xl border border-white/10 bg-white/5 px-3 text-xs text-foreground placeholder:text-foreground/40 focus:border-pink/50 focus:outline-none focus:ring-2 focus:ring-pink/30"
          />
          <textarea
            value={form.full}
            onChange={(e) => setForm({ ...form, full: e.target.value })}
            placeholder="آدرس کامل"
            rows={2}
            className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-foreground placeholder:text-foreground/40 focus:border-pink/50 focus:outline-none focus:ring-2 focus:ring-pink/30"
          />
          <input
            value={form.postalCode}
            onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
            placeholder="کد پستی"
            dir="ltr"
            className="h-10 w-full rounded-xl border border-white/10 bg-white/5 px-3 text-xs text-foreground placeholder:text-foreground/40 focus:border-pink/50 focus:outline-none focus:ring-2 focus:ring-pink/30"
          />
          <button
            type="submit"
            className="btn-pink-gradient flex h-10 w-full items-center justify-center rounded-full text-xs font-bold"
          >
            ذخیره آدرس
          </button>
        </form>
      )}

      {addresses.map((a) => (
        <div
          key={a.id}
          className={cn(
            "rounded-2xl border p-3",
            a.isDefault
              ? "border-pink/40 bg-pink/5"
              : "border-white/8 bg-white/[0.03]"
          )}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <div className="mb-1 flex items-center gap-2">
                <span className="text-sm font-bold text-white">
                  {a.recipient}
                </span>
                {a.isDefault && (
                  <span className="rounded-full bg-pink/20 px-2 py-0.5 text-[9px] font-bold text-pink-light">
                    پیش‌فرض
                  </span>
                )}
              </div>
              <p className="text-xs text-foreground/65">{a.full}</p>
              <p className="mt-1 text-[10px] text-foreground/50">
                {a.city} — کد پستی: {a.postalCode}
              </p>
            </div>
            <div className="flex flex-col gap-1">
              {!a.isDefault && (
                <button
                  onClick={() => setDefaultAddress(a.id)}
                  className="text-[10px] text-foreground/50 transition-colors hover:text-pink-light"
                >
                  پیش‌فرض
                </button>
              )}
              <button
                onClick={() => removeAddress(a.id)}
                className="flex h-7 w-7 items-center justify-center rounded-full text-foreground/40 transition-all hover:bg-red-500/15 hover:text-red-400"
              >
                <Trash2 className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function RewardsTab({
  points,
  tier,
}: {
  points: number;
  tier: string;
}) {
  const nextTierPoints = tier === "silver" ? 3000 : tier === "gold" ? 10000 : 50000;
  const progress = Math.min(100, (points / nextTierPoints) * 100);

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-gold/20 bg-gradient-to-br from-gold/10 to-pink/5 p-5 text-center">
        <span className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-gold to-pink neon-gold">
          <Gift className="h-8 w-8 text-white" />
        </span>
        <p className="text-3xl font-bold text-gold" style={{ color: "#ffd85c" }}>
          {new Intl.NumberFormat("fa-IR").format(points)}
        </p>
        <p className="text-xs text-foreground/60">امتیاز شما</p>
      </div>

      <div>
        <div className="mb-2 flex justify-between text-xs">
          <span className="text-foreground/60">تا سطح بعدی</span>
          <span className="font-bold text-white">
            {new Intl.NumberFormat("fa-IR").format(nextTierPoints - points)} امتیاز دیگر
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-l from-gold to-pink transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {[
          { pts: 1000, reward: "تخفیف ۵٪", icon: Gift },
          { pts: 3000, reward: "ارسال رایگان", icon: Truck },
          { pts: 5000, reward: "هدیه ویژه", icon: Star },
        ].map((r, i) => {
          const Icon = r.icon;
          const unlocked = points >= r.pts;
          return (
            <div
              key={i}
              className={cn(
                "rounded-xl border p-3 text-center transition-all",
                unlocked
                  ? "border-green-400/30 bg-green-400/10"
                  : "border-white/8 bg-white/[0.02] opacity-60"
              )}
            >
              <Icon
                className={cn(
                  "mx-auto mb-1 h-5 w-5",
                  unlocked ? "text-green-400" : "text-foreground/40"
                )}
              />
              <p className="text-[10px] font-bold text-white">{r.reward}</p>
              <p className="text-[9px] text-foreground/50">
                {new Intl.NumberFormat("fa-IR").format(r.pts)} امتیاز
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

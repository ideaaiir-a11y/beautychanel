"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import {
  X,
  ShoppingBag,
  MapPin,
  CreditCard,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Shield,
  Lock,
  Truck,
  Plus,
  Minus,
  Trash2,
  Sparkles,
  Tag,
} from "lucide-react";
import { useUI } from "@/lib/ui-store";
import { useCart, cartKey } from "@/lib/cart-store";
import { useOrders } from "@/lib/account-store";
import { formatToman } from "@/lib/format";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { CCLogo } from "@/components/ui-custom/cc-logo";

type Step = 0 | 1 | 2 | 3;
const STEPS = [
  { id: 0, label: "سبد خرید", icon: ShoppingBag },
  { id: 1, label: "آدرس", icon: MapPin },
  { id: 2, label: "پرداخت", icon: CreditCard },
  { id: 3, label: "تأیید", icon: CheckCircle2 },
] as const;

type AddressForm = {
  firstName: string;
  lastName: string;
  phone: string;
  province: string;
  city: string;
  line: string;
  postal: string;
};

const EMPTY_ADDRESS: AddressForm = {
  firstName: "",
  lastName: "",
  phone: "",
  province: "تهران",
  city: "",
  line: "",
  postal: "",
};

export function CheckoutModal() {
  const { isCheckoutOpen, closeCheckout } = useUI();
  const { items, increment, decrement, removeItem, total, clear } =
    useCart();
  const addOrder = useOrders((s) => s.addOrder);
  const { toast } = useToast();
  const [mounted, setMounted] = React.useState(false);
  const [step, setStep] = React.useState<Step>(0);
  const [orderId, setOrderId] = React.useState("");

  // Lifted form state so placeOrder can use the real, validated values.
  const [address, setAddress] = React.useState<AddressForm>(EMPTY_ADDRESS);
  const [appliedCoupon, setAppliedCoupon] = React.useState<{
    code: string;
    discount: number;
  } | null>(null);
  const [deliveryFull, setDeliveryFull] = React.useState("");
  const [deliverySlot, setDeliverySlot] = React.useState("");
  const [paymentMethod, setPaymentMethod] = React.useState<"online" | "cod">(
    "online"
  );

  const updateAddress = (key: keyof AddressForm, value: string) =>
    setAddress((prev) => ({ ...prev, [key]: value }));

  React.useEffect(() => setMounted(true), []);

  // Reset transient form state whenever a new checkout starts.
  React.useEffect(() => {
    if (isCheckoutOpen) {
      setStep(0);
      setAddress(EMPTY_ADDRESS);
      setAppliedCoupon(null);
      setDeliveryFull("");
      setDeliverySlot("");
      setPaymentMethod("online");
    }
  }, [isCheckoutOpen]);

  React.useEffect(() => {
    if (!isCheckoutOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCheckout();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isCheckoutOpen, closeCheckout]);

  if (!mounted) return null;

  const totalPrice = total();
  const shipping = totalPrice >= 5000000 || totalPrice === 0 ? 0 : 250000;
  const subtotal = totalPrice - shipping;
  const couponDiscount = appliedCoupon
    ? Math.round(subtotal * appliedCoupon.discount)
    : 0;
  const grandTotal = totalPrice - couponDiscount;

  const next = () => {
    if (step === 0 && items.length === 0) {
      toast({
        title: "سبد خرید خالی است",
        description: "ابتدا محصولی به سبد اضافه کنید.",
        variant: "destructive",
      });
      return;
    }
    if (step === 1) {
      if (
        !address.firstName.trim() ||
        !address.lastName.trim() ||
        !address.phone.trim() ||
        !address.city.trim() ||
        !address.line.trim()
      ) {
        toast({
          title: "لطفاً اطلاعات آدرس را کامل کنید",
          description: "نام، نام خانوادگی، موبایل، شهر و آدرس الزامی است.",
          variant: "destructive",
        });
        return;
      }
    }
    if (step < 3) setStep((s) => (s + 1) as Step);
  };
  const back = () => {
    if (step > 0) setStep((s) => (s - 1) as Step);
  };

  const placeOrder = () => {
    const id = "CH-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    const parts = [
      address.line.trim(),
      address.city.trim(),
      address.province.trim(),
    ].filter(Boolean);
    const addressText = parts.join("، ");
    const extra: string[] = [];
    if (deliveryFull) extra.push(`تحویل: ${deliveryFull}`);
    if (deliverySlot) extra.push(`ساعت ${deliverySlot}`);
    extra.push(`پرداخت: ${paymentMethod === "cod" ? "در محل" : "آنلاین"}`);
    if (appliedCoupon) extra.push(`کد تخفیف: ${appliedCoupon.code}`);
    const fullAddress = [addressText, ...extra].filter(Boolean).join(" — ");
    addOrder({
      id,
      date: new Date().toLocaleDateString("fa-IR"),
      total: grandTotal,
      status: "processing",
      items: items.map((it) => ({
        name: it.name,
        emoji: it.emoji ?? "",
        image: it.image,
        price: it.price,
        quantity: it.quantity,
        accent: it.accent,
      })),
      address: fullAddress,
    });
    setOrderId(id);
    setStep(3);
    clear();
    toast({
      title: "سفارش ثبت شد! ✨",
      description: `کد سفارش: ${id}`,
    });
  };

  const close = () => {
    closeCheckout();
    if (step === 3) setStep(0);
  };

  return createPortal(
    <div
      className={cn(
        "fixed inset-0 z-[80] flex items-start justify-center p-4 pt-[5vh] transition-all duration-300",
        isCheckoutOpen ? "visible opacity-100" : "invisible opacity-0"
      )}
      aria-hidden={!isCheckoutOpen}
    >
      <div
        onClick={close}
        className="absolute inset-0 bg-black/70 backdrop-blur-md"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="تکمیل سفارش"
        className={cn(
          "relative z-10 w-full max-w-3xl overflow-hidden rounded-[28px] transition-all duration-300",
          isCheckoutOpen ? "scale-100 opacity-100" : "scale-95 opacity-0"
        )}
        style={{
          background: "rgba(13, 14, 27, 0.97)",
          backdropFilter: "blur(28px) saturate(160%)",
          WebkitBackdropFilter: "blur(28px) saturate(160%)",
          border: "1px solid rgba(255, 255, 255, 0.14)",
          boxShadow:
            "0 30px 80px rgba(0,0,0,0.5), 0 0 50px rgba(255, 79, 135, 0.25)",
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-l from-pink/15 to-purple/15 px-5 py-4 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-pink to-purple neon-pink">
              <CCLogo className="h-5 w-5 text-white" />
            </span>
            <div>
              <h3
                className="text-base font-bold text-white"
                style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
              >
                تکمیل سفارش
              </h3>
              <p className="text-xs text-foreground/55">
                {STEPS[step].label}
              </p>
            </div>
          </div>
          <button
            onClick={close}
            aria-label="بستن"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-foreground/70 transition-all hover:bg-white/10 hover:text-pink-light"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Stepper */}
        <div className="border-b border-white/10 px-5 py-4">
          <div className="flex items-center justify-between">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              const done = i < step;
              const active = i === step;
              return (
                <React.Fragment key={s.id}>
                  <div className="flex flex-col items-center gap-1.5">
                    <span
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all",
                        done && "border-green-400 bg-green-400/20 text-green-400",
                        active &&
                          "border-pink bg-gradient-to-br from-pink to-purple text-white neon-pink",
                        !done &&
                          !active &&
                          "border-white/15 bg-white/5 text-foreground/40"
                      )}
                    >
                      {done ? <CheckCircle2 className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
                    </span>
                    <span
                      className={cn(
                        "text-[10px] font-medium sm:text-xs",
                        active ? "text-pink-light" : "text-foreground/50"
                      )}
                    >
                      {s.label}
                    </span>
                  </div>
                  {i < STEPS.length - 1 && (
                    <div
                      className={cn(
                        "mx-1 h-0.5 flex-1 rounded-full transition-all duration-500",
                        i < step ? "bg-green-400" : "bg-white/10"
                      )}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Body */}
        <div className="max-h-[55vh] overflow-y-auto px-5 py-5">
          {step === 0 && <CartStep
            items={items}
            increment={increment}
            decrement={decrement}
            removeItem={removeItem}
            total={totalPrice}
          />}
          {step === 1 && (
            <AddressStep
              address={address}
              updateAddress={updateAddress}
              onDeliveryChange={(full, slot) => {
                setDeliveryFull(full);
                setDeliverySlot(slot);
              }}
            />
          )}
          {step === 2 && (
            <PaymentStep
              total={grandTotal}
              shipping={shipping}
              subtotal={subtotal}
              appliedCoupon={appliedCoupon}
              setAppliedCoupon={setAppliedCoupon}
              paymentMethod={paymentMethod}
              setPaymentMethod={setPaymentMethod}
            />
          )}
          {step === 3 && <ConfirmStep orderId={orderId} />}
        </div>

        {/* Footer */}
        {step < 3 && (
          <div className="border-t border-white/10 bg-black/30 p-4 backdrop-blur-md">
            <div className="mb-3 flex items-center justify-between text-sm">
              <span className="text-foreground/60">مبلغ نهایی</span>
              <span className="text-lg font-bold text-white">
                {formatToman(grandTotal)}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {step > 0 && (
                <button
                  onClick={back}
                  className="flex h-12 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 text-sm font-medium text-foreground/80 transition-all hover:bg-white/10"
                >
                  <ArrowRight className="h-4 w-4" />
                  بازگشت
                </button>
              )}
              <button
                onClick={step === 2 ? placeOrder : next}
                className="btn-pink-gradient flex h-12 flex-1 items-center justify-center gap-2 rounded-full text-sm font-bold"
              >
                {step === 2 ? (
                  <>
                    <Lock className="h-4 w-4" />
                    پرداخت و ثبت سفارش
                  </>
                ) : (
                  <>
                    ادامه
                    <ArrowLeft className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        )}
        {step === 3 && (
          <div className="border-t border-white/10 bg-black/30 p-4 backdrop-blur-md">
            <button
              onClick={close}
              className="btn-pink-gradient flex h-12 w-full items-center justify-center gap-2 rounded-full text-sm font-bold"
            >
              بازگشت به فروشگاه
              <ArrowLeft className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}

/* ---------- Step 0: Cart review ---------- */
function CartStep({
  items,
  increment,
  decrement,
  removeItem,
  total,
}: {
  items: ReturnType<typeof useCart.getState>["items"];
  increment: (id: string) => void;
  decrement: (id: string) => void;
  removeItem: (id: string) => void;
  total: number;
}) {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 py-10 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/5">
          <ShoppingBag className="h-9 w-9 text-foreground/30" />
        </div>
        <p className="text-sm font-bold text-white">سبد خرید شما خالی است</p>
        <p className="text-xs text-foreground/55">
          برای ادامه، محصولی به سبد اضافه کنید
        </p>
      </div>
    );
  }
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div
          key={item.id}
          className="flex gap-3 rounded-2xl border border-white/8 bg-white/[0.03] p-3"
        >
          <div
            className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl"
            style={{ background: item.accent + "18" }}
          >
            {item.image ? (
              <img
                src={item.image}
                alt={item.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="text-2xl">{item.emoji}</span>
            )}
          </div>
          <div className="flex flex-1 flex-col">
            <div className="flex items-start justify-between gap-2">
              <h4 className="text-sm font-bold text-white">{item.name}</h4>
              <button
                onClick={() => removeItem(cartKey(item))}
                aria-label="حذف"
                className="flex h-7 w-7 items-center justify-center rounded-full text-foreground/40 transition-all hover:bg-red-500/15 hover:text-red-400"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="mt-auto flex items-center justify-between">
              <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1">
                <button
                  onClick={() => increment(cartKey(item))}
                  className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-white transition-all hover:bg-pink"
                >
                  <Plus className="h-3 w-3" />
                </button>
                <span className="min-w-[1.5rem] text-center text-xs font-bold text-white">
                  {new Intl.NumberFormat("fa-IR").format(item.quantity)}
                </span>
                <button
                  onClick={() => decrement(cartKey(item))}
                  className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-white transition-all hover:bg-white/20"
                >
                  <Minus className="h-3 w-3" />
                </button>
              </div>
              <span
                className="text-sm font-bold"
                style={{ color: item.accent }}
              >
                {formatToman(item.price * item.quantity)}
              </span>
            </div>
          </div>
        </div>
      ))}
      <div className="flex items-center justify-between border-t border-white/8 pt-3 text-sm">
        <span className="text-foreground/60">جمع کل</span>
        <span className="font-bold text-white">{formatToman(total)}</span>
      </div>
    </div>
  );
}

/* ---------- Step 1: Address ---------- */
function AddressStep({
  address,
  updateAddress,
  onDeliveryChange,
}: {
  address: AddressForm;
  updateAddress: (key: keyof AddressForm, value: string) => void;
  onDeliveryChange: (full: string, slot: string) => void;
}) {
  const provinces = [
    "تهران",
    "اصفهان",
    "فارس",
    "خراسان رضوی",
    "آذربایجان شرقی",
    "گیلان",
    "مازندران",
    "البرز",
  ];
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Field
          label="نام"
          placeholder="نام"
          value={address.firstName}
          onChange={(e) => updateAddress("firstName", e.target.value)}
        />
        <Field
          label="نام خانوادگی"
          placeholder="نام خانوادگی"
          value={address.lastName}
          onChange={(e) => updateAddress("lastName", e.target.value)}
        />
      </div>
      <Field
        label="شماره موبایل"
        placeholder="09xxxxxxxxx"
        dir="ltr"
        type="tel"
        value={address.phone}
        onChange={(e) => updateAddress("phone", e.target.value)}
      />
      <div>
        <label className="mb-1.5 block text-xs font-medium text-foreground/70">
          استان
        </label>
        <select
          value={address.province}
          onChange={(e) => updateAddress("province", e.target.value)}
          className="h-11 w-full rounded-2xl border border-white/10 bg-white/5 px-4 text-sm text-foreground backdrop-blur-md focus:border-pink/50 focus:outline-none focus:ring-2 focus:ring-pink/30"
        >
          {provinces.map((p) => (
            <option key={p} className="bg-[#0D0E1B]">
              {p}
            </option>
          ))}
        </select>
      </div>
      <Field
        label="شهر"
        placeholder="شهر"
        value={address.city}
        onChange={(e) => updateAddress("city", e.target.value)}
      />
      <div>
        <label className="mb-1.5 block text-xs font-medium text-foreground/70">
          آدرس کامل
        </label>
        <textarea
          value={address.line}
          onChange={(e) => updateAddress("line", e.target.value)}
          placeholder="خیابان، کوچه، پلاک، واحد..."
          rows={3}
          className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground placeholder:text-foreground/40 backdrop-blur-md focus:border-pink/50 focus:outline-none focus:ring-2 focus:ring-pink/30"
        />
      </div>
      <Field
        label="کد پستی"
        placeholder="کد پستی ۱۰ رقمی"
        dir="ltr"
        value={address.postal}
        onChange={(e) => updateAddress("postal", e.target.value)}
      />

      {/* Delivery date picker */}
      <DeliveryDatePicker onSelect={onDeliveryChange} />
    </div>
  );
}

function DeliveryDatePicker({
  onSelect,
}: {
  onSelect: (full: string, slot: string) => void;
}) {
  const [selected, setSelected] = React.useState(0);

  // Generate next 5 business days
  const dates = React.useMemo(() => {
    const result: { label: string; day: string; date: string; full: string }[] = [];
    const d = new Date();
    let added = 0;
    while (added < 5) {
      d.setDate(d.getDate() + 1);
      // Skip Fridays (day 5 in Iran weekend)
      if (d.getDay() !== 5) {
        result.push({
          label: new Intl.DateTimeFormat("fa-IR", { weekday: "short" }).format(d),
          day: new Intl.DateTimeFormat("fa-IR", { day: "numeric" }).format(d),
          date: new Intl.DateTimeFormat("fa-IR", { month: "short" }).format(d),
          full: new Intl.DateTimeFormat("fa-IR", {
            weekday: "long",
            day: "numeric",
            month: "long",
          }).format(d),
        });
        added++;
      }
    }
    return result;
  }, []);

  const timeSlots = ["۹ تا ۱۲", "۱۲ تا ۱۵", "۱۵ تا ۱۸", "۱۸ تا ۲۱"];
  const [slot, setSlot] = React.useState(0);

  const report = React.useCallback(
    (dIndex: number, sIndex: number) => {
      onSelect(dates[dIndex]?.full ?? "", timeSlots[sIndex]);
    },
    [dates, timeSlots, onSelect]
  );

  // Report the initial selection on mount.
  React.useEffect(() => {
    report(selected, slot);
  }, [report]);

  return (
    <div>
      <label className="mb-2 block text-xs font-medium text-foreground/70">
        تاریخ و زمان تحویل
      </label>
      {/* Date picker */}
      <div className="no-scrollbar mb-2 flex gap-2 overflow-x-auto pb-1">
        {dates.map((d, i) => (
          <button
            key={i}
            onClick={() => {
              setSelected(i);
              report(i, slot);
            }}
            className={cn(
              "flex min-w-[68px] shrink-0 flex-col items-center gap-0.5 rounded-xl border px-3 py-2 transition-all",
              selected === i
                ? "border-pink/50 bg-pink/10 neon-pink"
                : "border-white/10 bg-white/5 hover:bg-white/10"
            )}
          >
            <span
              className={cn(
                "text-[10px]",
                selected === i ? "text-pink-light" : "text-foreground/50"
              )}
            >
              {d.label}
            </span>
            <span className="text-sm font-bold text-white">{d.day}</span>
            <span className="text-[9px] text-foreground/50">{d.date}</span>
          </button>
        ))}
      </div>
      {/* Time slots */}
      <div className="flex flex-wrap gap-2">
        {timeSlots.map((s, i) => (
          <button
            key={i}
            onClick={() => {
              setSlot(i);
              report(selected, i);
            }}
            className={cn(
              "rounded-full border px-3 py-1.5 text-xs font-medium transition-all",
              slot === i
                ? "border-pink/50 bg-pink/10 text-pink-light"
                : "border-white/10 bg-white/5 text-foreground/65 hover:bg-white/10"
            )}
          >
            {s}
          </button>
        ))}
      </div>
      <p className="mt-2 text-[10px] text-foreground/45">
        تحویل: {dates[selected]?.full} — بازه {timeSlots[slot]}
      </p>
    </div>
  );
}

/* ---------- Step 2: Payment ---------- */
function PaymentStep({
  total,
  shipping,
  subtotal,
  appliedCoupon,
  setAppliedCoupon,
  paymentMethod,
  setPaymentMethod,
}: {
  total: number;
  shipping: number;
  subtotal: number;
  appliedCoupon: { code: string; discount: number } | null;
  setAppliedCoupon: (
    c: { code: string; discount: number } | null
  ) => void;
  paymentMethod: "online" | "cod";
  setPaymentMethod: (m: "online" | "cod") => void;
}) {
  const [coupon, setCoupon] = React.useState("");
  const { toast } = useToast();

  const applyCoupon = () => {
    const code = coupon.trim().toUpperCase();
    if (!code) return;
    // Demo coupon codes
    const coupons: Record<string, number> = {
      CHANEL15: 0.15,
      BEAUTY10: 0.1,
      WELCOME: 0.2,
    };
    if (coupons[code]) {
      setAppliedCoupon({ code, discount: coupons[code] });
      toast({
        title: "کد تخفیف اعمال شد! 🎉",
        description: `${new Intl.NumberFormat("fa-IR", {
          style: "percent",
        }).format(coupons[code])} تخفیف روی سفارش شما`,
      });
    } else {
      toast({
        title: "کد تخفیف نامعتبر",
        description: "کد وارد شده معتبر نیست.",
        variant: "destructive",
      });
    }
  };

  // `total` (grandTotal) already has the coupon subtracted upstream; the
  // summary block below recomputes it only to display the discount line, so
  // the payable amount must stay `total` and not subtract the coupon twice.
  const couponDiscount = appliedCoupon
    ? Math.round(subtotal * appliedCoupon.discount)
    : 0;
  const finalTotal = total;

  return (
    <div className="space-y-4">
      {/* Payment methods */}
      <div className="space-y-2">
        <button
          onClick={() => setPaymentMethod("online")}
          className={cn(
            "flex w-full items-center gap-3 rounded-2xl border p-3 text-right transition-all",
            paymentMethod === "online"
              ? "border-pink/50 bg-pink/10 neon-pink"
              : "border-white/10 bg-white/5 hover:bg-white/8"
          )}
        >
          <CreditCard className="h-5 w-5 text-pink-light" />
          <div className="flex-1">
            <p className="text-sm font-bold text-white">پرداخت آنلاین</p>
            <p className="text-[11px] text-foreground/55">
              پرداخت با درگاه امن بانکی
            </p>
          </div>
          <span
            className={cn(
              "flex h-5 w-5 items-center justify-center rounded-full border-2",
              paymentMethod === "online" ? "border-pink bg-pink" : "border-white/20"
            )}
          >
            {paymentMethod === "online" && (
              <span className="h-2 w-2 rounded-full bg-white" />
            )}
          </span>
        </button>
        <button
          onClick={() => setPaymentMethod("cod")}
          className={cn(
            "flex w-full items-center gap-3 rounded-2xl border p-3 text-right transition-all",
            paymentMethod === "cod"
              ? "border-pink/50 bg-pink/10 neon-pink"
              : "border-white/10 bg-white/5 hover:bg-white/8"
          )}
        >
          <Truck className="h-5 w-5 text-pink-light" />
          <div className="flex-1">
            <p className="text-sm font-bold text-white">پرداخت در محل</p>
            <p className="text-[11px] text-foreground/55">
              پرداخت هنگام تحویل سفارش
            </p>
          </div>
          <span
            className={cn(
              "flex h-5 w-5 items-center justify-center rounded-full border-2",
              paymentMethod === "cod" ? "border-pink bg-pink" : "border-white/20"
            )}
          >
            {paymentMethod === "cod" && <span className="h-2 w-2 rounded-full bg-white" />}
          </span>
        </button>
      </div>

      {/* Coupon code input */}
      <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
        <p className="mb-2 text-xs font-medium text-foreground/70">
          کد تخفیف
        </p>
        {appliedCoupon ? (
          <div className="flex items-center justify-between rounded-xl border border-green-400/30 bg-green-400/10 px-3 py-2">
            <span className="flex items-center gap-2 text-sm font-bold text-green-400">
              <CheckCircle2 className="h-4 w-4" />
              {appliedCoupon.code}
            </span>
            <button
              onClick={() => {
                setAppliedCoupon(null);
                setCoupon("");
              }}
              className="text-xs text-foreground/50 hover:text-red-400"
            >
              حذف
            </button>
          </div>
        ) : (
          <div className="flex gap-2">
            <input
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
              placeholder="کد تخفیف خود را وارد کنید"
              dir="ltr"
              className="h-10 flex-1 rounded-xl border border-white/10 bg-white/5 px-3 text-sm text-foreground placeholder:text-foreground/40 focus:border-pink/50 focus:outline-none focus:ring-2 focus:ring-pink/30"
            />
            <button
              onClick={applyCoupon}
              className="rounded-xl bg-gradient-to-l from-pink to-purple px-4 text-sm font-bold text-white transition-all hover:neon-pink"
            >
              اعمال
            </button>
          </div>
        )}
        <p className="mt-2 text-[10px] text-foreground/40">
          کدهای نمونه: CHANEL15، BEAUTY10، WELCOME
        </p>
      </div>

      {/* Order summary */}
      <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
        <p className="mb-3 text-xs font-medium text-foreground/70">
          خلاصه سفارش
        </p>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-foreground/60">جمع کالاها</span>
            <span className="text-white">{formatToman(subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-foreground/60">هزینه ارسال</span>
            <span className="text-white">
              {shipping === 0 ? "رایگان" : formatToman(shipping)}
            </span>
          </div>
          {couponDiscount > 0 && (
            <div className="flex justify-between text-green-400">
              <span className="flex items-center gap-1">
                <Tag className="h-3.5 w-3.5" />
                تخفیف ({appliedCoupon?.code})
              </span>
              <span>- {formatToman(couponDiscount)}</span>
            </div>
          )}
          <div className="flex justify-between border-t border-white/8 pt-2">
            <span className="font-bold text-white">مبلغ قابل پرداخت</span>
            <span className="font-bold text-pink-light">
              {formatToman(finalTotal)}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center gap-4 text-[11px] text-foreground/50">
        <span className="flex items-center gap-1">
          <Shield className="h-3.5 w-3.5 text-pink-light" />
          پرداخت امن
        </span>
        <span className="flex items-center gap-1">
          <Lock className="h-3.5 w-3.5 text-pink-light" />
          رمزنگاری SSL
        </span>
      </div>
    </div>
  );
}

/* ---------- Step 3: Confirmation ---------- */
function ConfirmStep({ orderId }: { orderId: string }) {
  return (
    <div className="flex flex-col items-center gap-4 py-8 text-center">
      <div className="relative">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-green-400/30 to-pink/30 neon-pink">
          <CheckCircle2 className="h-12 w-12 text-green-400" />
        </div>
        <Sparkles className="absolute -right-2 -top-2 h-6 w-6 animate-sparkle text-gold" />
      </div>
      <div>
        <h3
          className="text-2xl font-bold text-white"
          style={{ fontFamily: "var(--font-lalezar), sans-serif" }}
        >
          سفارش شما با موفقیت ثبت شد!
        </h3>
        <p className="mt-2 text-sm text-foreground/65">
          از خرید شما سپاسگزاریم. به زودی با شما تماس خواهیم گرفت.
        </p>
      </div>
      <div className="rounded-2xl border border-white/10 bg-white/5 px-6 py-3">
        <p className="text-xs text-foreground/55">کد پیگیری سفارش</p>
        <p
          className="mt-1 text-lg font-bold tracking-wider text-pink-light"
          dir="ltr"
        >
          {orderId}
        </p>
      </div>
      <div className="flex items-center gap-2 text-xs text-foreground/55">
        <Truck className="h-4 w-4 text-pink-light" />
        ارسال طی ۲ تا ۵ روز کاری
      </div>
    </div>
  );
}

/* ---------- Reusable field ---------- */
function Field({
  label,
  ...props
}: {
  label: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-foreground/70">
        {label}
      </label>
      <input
        {...props}
        className="h-11 w-full rounded-2xl border border-white/10 bg-white/5 px-4 text-sm text-foreground placeholder:text-foreground/40 backdrop-blur-md focus:border-pink/50 focus:outline-none focus:ring-2 focus:ring-pink/30"
      />
    </div>
  );
}

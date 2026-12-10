"use client";

import Image from "next/image";
import { ArrowLeft, Check, ShoppingCart, Trash2, Truck } from "lucide-react";
import { useState } from "react";
import { products, productNames } from "@/features/creator/data/store";

const steps = ["Account", "Shipping", "Payment", "Confirm"];
const field =
  "mt-2 w-full rounded-md border border-[var(--hype-line)] bg-[var(--hype-bg)] px-3 py-3 text-sm outline-none focus:border-[var(--hype-pink)]";

export default function ShopCheckout({
  bag,
  onBack,
  onRemove,
}: {
  bag: string[];
  onBack: () => void;
  onRemove: (name: string) => void;
}) {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [mobileNumber, setMobileNumber] = useState("");
  const [paymentMessage, setPaymentMessage] = useState("");
  const [promoInput, setPromoInput] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoMessage, setPromoMessage] = useState("");
  const [details, setDetails] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    county: "",
    postal: "",
    payment: "",
  });
  const items = products.filter((product) => bag.includes(product.name));
  const total = items.reduce(
    (sum, item) =>
      sum +
      Number(item.price.replace(/,/g, "")) *
        bag.filter((name) => name === item.name).length,
    0,
  );
  const shipping = 0;
  const estimatedTax = Math.round(total * 0.08 * 100) / 100;
  const discount = promoApplied && total > 0 ? Math.min(56, total) : 0;
  const orderTotal =
    Math.round((total + shipping + estimatedTax - discount) * 100) / 100;
  const formatAmount = (value: number) =>
    value.toLocaleString("en-KE", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  const update = (key: keyof typeof details, value: string) =>
    setDetails((current) => ({ ...current, [key]: value }));
  const input = (
    label: string,
    key: keyof typeof details,
    type = "text",
    required = true,
  ) => (
    <label className="block text-xs font-semibold">
      {label}
      <input
        className={field}
        type={type}
        value={details[key]}
        onChange={(event) => update(key, event.target.value)}
        required={required}
      />
    </label>
  );

  return (
    <div className="min-h-screen bg-[var(--hype-bg)] pb-16 text-[var(--hype-text)]">
      <div className="bg-[#890d4b] px-5 py-5 text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <span className="text-lg font-bold tracking-[0.16em]">HYPECHAIN</span>
          <span className="text-sm font-semibold sm:text-base">
            Demi Wilkinson&apos;s Store
          </span>
        </div>
      </div>
      <div className="border-b border-[var(--hype-line)] bg-[var(--hype-surface)] px-5 py-4">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => (step === 0 || done ? onBack() : setStep(step - 1))}
            className="flex items-center gap-2 text-xs font-semibold text-[var(--hype-muted)]"
          >
            <ArrowLeft size={16} />{" "}
            {step === 0 || done ? "Back to shop" : `Back to ${steps[step - 1]}`}
          </button>
          <nav
            aria-label="Checkout progress"
            className="flex flex-wrap gap-3 sm:gap-5"
          >
            {steps.map((name, index) => (
              <span
                key={name}
                aria-current={step === index && !done ? "step" : undefined}
                className={`flex items-center gap-1.5 text-xs font-semibold ${index < step || done ? "text-emerald-500" : index === step ? "text-[var(--hype-pink2)]" : "text-[var(--hype-muted)]"}`}
              >
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full text-white ${index < step || done ? "bg-emerald-500" : index === step ? "bg-[var(--hype-pink)]" : "bg-[var(--hype-muted)]"}`}
                >
                  {index < step || done ? <Check size={13} /> : index + 1}
                </span>
                {name}
              </span>
            ))}
          </nav>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-5 pt-9">
        <h1 className="text-2xl font-bold">
          {done ? "Preview complete" : "Checkout"}
        </h1>
        <p className="mt-2 text-xs text-[var(--hype-muted)]">
          Preview checkout: no payment will be collected and no order will be
          placed.
        </p>
        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_400px]">
          <div>
            {done ? (
              <div className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6">
                <h2 className="text-lg font-bold">
                  Your checkout preview is complete
                </h2>
                <p className="mt-2 text-sm text-[var(--hype-muted)]">
                  This was a demonstration. Your order has not been submitted.
                </p>
                <button
                  type="button"
                  onClick={onBack}
                  className="mt-6 rounded-md bg-[var(--hype-pink)] px-5 py-3 text-sm font-semibold text-white"
                >
                  Return to shop
                </button>
              </div>
            ) : (
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  if (step === 3) setDone(true);
                  else setStep(step + 1);
                }}
              >
                {step === 0 && (
                  <div className="space-y-5">
                    <div>
                      <h2 className="font-bold">Account details</h2>
                      <p className="mt-1 text-sm text-[var(--hype-muted)]">
                        Tell us who this order is for.
                      </p>
                    </div>
                    {input("Full name", "name")}
                    {input("Email address", "email", "email")}
                    {input("Phone number", "phone", "tel")}
                  </div>
                )}
                {step === 1 && (
                  <div className="space-y-5">
                    <div>
                      <h2 className="font-bold">Shipping details</h2>
                      <p className="mt-1 text-sm text-[var(--hype-muted)]">
                        Where should your order be delivered?
                      </p>
                    </div>
                    {input("Street address", "address")}
                    <div className="grid gap-5 sm:grid-cols-2">
                      {input("City or town", "city")}
                      {input("County", "county")}
                    </div>
                    {input("Postal code (optional)", "postal", "text", false)}
                  </div>
                )}
                {step === 2 && (
                  <div>
                    <h2 className="font-bold">Customer and shipping details</h2>
                    <div className="mt-3 rounded-lg bg-[var(--hype-surface2)] p-4 text-sm">
                      <p className="font-bold">{details.name}</p>
                      <p className="mt-2 text-[var(--hype-muted)]">
                        {details.address}, {details.city}, {details.county}{" "}
                        {details.postal}
                      </p>
                      <p className="mt-1 text-[var(--hype-muted)]">
                        {details.phone} · {details.email}
                      </p>
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="mt-3 text-xs font-semibold text-[var(--hype-pink2)]"
                      >
                        Edit details
                      </button>
                    </div>
                    <fieldset className="mt-8">
                      <legend className="text-sm font-bold">
                        How would you like to pay?
                      </legend>
                      {["M-Pesa", "Airtel Money", "Pay on delivery"].map(
                        (method) => (
                          <label
                            key={method}
                            className="flex cursor-pointer items-center justify-between gap-4 border-b border-[var(--hype-line)] py-5 text-sm"
                          >
                            <span className="flex items-center gap-3">
                              <input
                                type="radio"
                                name="payment"
                                value={method}
                                required
                                checked={details.payment === method}
                                onChange={() => update("payment", method)}
                                className="accent-[#bb155e]"
                              />
                              {method}
                            </span>
                            <span
                              aria-hidden="true"
                              className="flex items-center gap-1 text-xs font-semibold text-[var(--hype-muted)]"
                            >
                              {method === "Pay on delivery" ? (
                                <>
                                  <Truck size={20} /> Pay on delivery
                                </>
                              ) : method === "M-Pesa" ? (
                                <Image
                                  src="https://commons.wikimedia.org/wiki/Special:FilePath/M-PESA%20LOGO-01.svg"
                                  alt=""
                                  width={72}
                                  height={38}
                                  unoptimized
                                  className="h-8 w-auto object-contain"
                                />
                              ) : (
                                <>
                                  <Image
                                    src="https://commons.wikimedia.org/wiki/Special:FilePath/Airtel%20Africa%20logo.svg"
                                    alt=""
                                    width={55}
                                    height={28}
                                    unoptimized
                                    className="h-7 w-auto object-contain"
                                  />
                                  <span>money</span>
                                </>
                              )}
                            </span>
                          </label>
                        ),
                      )}
                      {(details.payment === "M-Pesa" ||
                        details.payment === "Airtel Money") && (
                        <div className="mt-4">
                          <label
                            htmlFor="payment-phone"
                            className="text-xs font-semibold"
                          >
                            Mobile money phone number
                          </label>
                          <div className="mt-2 flex gap-2">
                            <div className="flex min-w-0 flex-1 items-center rounded-md border border-[var(--hype-line)] bg-[var(--hype-bg)]">
                              <span className="border-r border-[var(--hype-line)] px-3 text-sm">
                                +254
                              </span>
                              <input
                                id="payment-phone"
                                type="tel"
                                inputMode="numeric"
                                autoComplete="tel-national"
                                placeholder="712 345 678"
                                value={mobileNumber}
                                onChange={(event) => {
                                  setMobileNumber(
                                    event.target.value
                                      .replace(/\D/g, "")
                                      .slice(0, 9),
                                  );
                                  setPaymentMessage("");
                                }}
                                className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm outline-none"
                              />
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                setPaymentMessage(
                                  mobileNumber.length === 9
                                    ? "Payment is unavailable in this preview. No charge was made."
                                    : "Enter a 9-digit phone number after +254.",
                                )
                              }
                              className="rounded-md bg-[var(--hype-pink)] px-5 py-3 text-sm font-bold text-white"
                            >
                              Pay
                            </button>
                          </div>
                          {paymentMessage && (
                            <p
                              role="status"
                              className="mt-2 text-xs text-[var(--hype-muted)]"
                            >
                              {paymentMessage}
                            </p>
                          )}
                        </div>
                      )}
                    </fieldset>
                  </div>
                )}
                {step === 3 && (
                  <div>
                    <h2 className="font-bold">Review your details</h2>
                    <div className="mt-4 space-y-5 rounded-lg bg-[var(--hype-surface2)] p-5 text-sm">
                      <div>
                        <p className="font-bold">Account</p>
                        <p className="mt-1 text-[var(--hype-muted)]">
                          {details.name} · {details.email} · {details.phone}
                        </p>
                        <button
                          type="button"
                          onClick={() => setStep(0)}
                          className="mt-2 text-xs text-[var(--hype-pink2)]"
                        >
                          Edit account
                        </button>
                      </div>
                      <div>
                        <p className="font-bold">Shipping</p>
                        <p className="mt-1 text-[var(--hype-muted)]">
                          {details.address}, {details.city}, {details.county}{" "}
                          {details.postal}
                        </p>
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="mt-2 text-xs text-[var(--hype-pink2)]"
                        >
                          Edit shipping
                        </button>
                      </div>
                      <div>
                        <p className="font-bold">Payment</p>
                        <p className="mt-1 text-[var(--hype-muted)]">
                          {details.payment}
                        </p>
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="mt-2 text-xs text-[var(--hype-pink2)]"
                        >
                          Edit payment
                        </button>
                      </div>
                    </div>
                  </div>
                )}
                <div className="mt-8 flex items-center justify-end gap-4">
                  <button
                    type="button"
                    onClick={() => (step === 0 ? onBack() : setStep(step - 1))}
                    className="mr-auto flex items-center gap-2 text-sm font-semibold text-[var(--hype-muted)] hover:text-[var(--hype-text)]"
                  >
                    <ArrowLeft size={16} />{" "}
                    {step === 0
                      ? "Back to shop"
                      : `Back to ${steps[step - 1].toLowerCase()}`}
                  </button>
                  <button
                    disabled={!items.length}
                    type="submit"
                    className="rounded-md bg-[var(--hype-pink)] px-8 py-3 text-sm font-bold text-white disabled:opacity-40"
                  >
                    {step === 3 ? "Confirm preview" : "Continue"}
                  </button>
                </div>
              </form>
            )}
          </div>
          <aside className="h-fit rounded-lg bg-[var(--hype-surface2)] p-5">
            <h2 className="flex items-center gap-2 text-sm font-bold uppercase">
              <ShoppingCart size={17} /> Order summary
            </h2>
            <div className="mt-5 space-y-4">
              {items.map((item) => (
                <div key={item.name} className="flex gap-3">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      unoptimized
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold">
                      {productNames[products.indexOf(item)]}
                    </p>
                    <p className="mt-1 text-xs font-bold text-[var(--hype-pink2)]">
                      KSH {item.price}
                    </p>
                    <p className="mt-1 text-xs text-[var(--hype-muted)]">
                      Qty: {bag.filter((name) => name === item.name).length}
                    </p>
                  </div>
                  {!done && (
                    <button
                      type="button"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => onRemove(item.name)}
                      className="self-start rounded-md p-1 text-red-600 hover:text-red-700"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              ))}
              {!items.length && (
                <p className="text-sm text-[var(--hype-muted)]">
                  Your bag is empty.
                </p>
              )}
            </div>
            <div className="mt-6 border-t border-[var(--hype-line)] pt-5">
              <label htmlFor="promo-code" className="text-xs font-semibold">
                Promo code
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  id="promo-code"
                  value={promoInput}
                  onChange={(event) => {
                    setPromoInput(event.target.value);
                    setPromoApplied(false);
                    setPromoMessage("");
                  }}
                  placeholder="Enter promo code"
                  disabled={done}
                  className="min-w-0 flex-1 rounded-md border border-[var(--hype-line)] bg-[var(--hype-surface)] px-3 py-2 text-sm outline-none focus:border-[var(--hype-pink)] disabled:opacity-50"
                />
                <button
                  type="button"
                  disabled={done || !items.length}
                  onClick={() => {
                    const valid =
                      promoInput.trim().toUpperCase() === "WELCOME20";
                    setPromoApplied(valid);
                    setPromoMessage(
                      valid
                        ? "Sample promo applied."
                        : "Promo code not recognised in this preview.",
                    );
                  }}
                  className="rounded-md bg-[var(--hype-pink)] px-4 py-2 text-xs font-semibold text-white disabled:opacity-50"
                >
                  Apply
                </button>
              </div>
              {promoMessage && (
                <p
                  role="status"
                  className="mt-2 text-xs text-[var(--hype-muted)]"
                >
                  {promoMessage}
                </p>
              )}
            </div>
            <div className="mt-5 space-y-3 border-t border-[var(--hype-line)] pt-5 text-sm">
              <div className="flex justify-between">
                <span className="text-[var(--hype-muted)]">
                  Subtotal · {bag.length} {bag.length === 1 ? "item" : "items"}
                </span>
                <span>KSH {formatAmount(total)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--hype-muted)]">Shipping</span>
                <span>Free</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--hype-muted)]">
                  Estimated tax (8% sample)
                </span>
                <span>KSH {formatAmount(estimatedTax)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between gap-2">
                  <span className="text-[var(--hype-muted)]">
                    Promo · WELCOME20
                  </span>
                  <span className="text-[var(--hype-green)]">
                    −KSH {formatAmount(discount)}
                  </span>
                </div>
              )}
              <div className="flex justify-between border-t border-[var(--hype-line)] pt-3 font-bold">
                <span>Total</span>
                <span className="text-[var(--hype-pink2)]">
                  KSH {formatAmount(orderTotal)}
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

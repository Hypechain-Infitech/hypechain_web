"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  FileText,
  Handshake,
  LockKeyhole,
  Send,
  ShieldCheck,
  Sparkles,
  Users
} from "lucide-react";
type FormValues = {
  creator: string;
  handle: string;
  campaign: string;
  deliverables: string;
  amount: string;
  due: string;
  payment: string;
  notes: string;
};

const initialValues: FormValues = {
  creator: "",
  handle: "",
  campaign: "Summer in Motion",
  deliverables: "",
  amount: "",
  due: "",
  payment: "After content approval",
  notes: "",
};

export default function CreateOfferForm() {
  const [values, setValues] = useState(initialValues);
  const [created, setCreated] = useState(false);

  const update = (key: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
  };

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCreated(true);
  };

  const creatorInitials = values.creator
    ? values.creator
        .trim()
        .split(/\s+/)
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "CR";
  const formattedAmount = values.amount
    ? `$${Number(values.amount).toLocaleString()}`
    : "$0";

  return (
    <main >

      <section
      >
      
        <div
          className={
            "page-content [width:min(100%,_1450px)] [margin:0_auto] [padding:36px_42px_28px] max-[1100px]:[padding-right:25px] max-[1100px]:[padding-left:25px] max-[760px]:[padding:26px_16px_20px] create-offer-content [padding-top:25px] [padding-bottom:44px] [&_.offer-detail-back]:[margin-bottom:20px] [&_.back-link]:[text-decoration:none] max-[760px]:[padding-top:21px]"
          }
        >
          {created && (
            <div className="mb-5 flex justify-end">
              <Link href="/brand/offers" className="inline-flex items-center gap-2 rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 py-2 text-sm font-semibold text-[var(--hype-text)] hover:border-[var(--hype-pink)]">
                <ArrowLeft size={16} /> Back to offers
              </Link>
            </div>
          )}

          {created ? (
            <section
              className={
                "offer-created-state [width:min(100%,_560px)] [margin:44px_auto] [padding:34px] [border:1px_solid_var(--hype-line)] [border-radius:10px] [background:var(--hype-surface)] [text-align:center] [&_.eyebrow]:[justify-content:center] [&_h1]:[margin-top:9px] [&_>_p]:[margin:0_auto_23px] [&_>_p]:[color:var(--hype-muted)] [&_>_p]:[font-size:14px] [&_>_p]:[line-height:1.6] max-[760px]:[margin:22px_auto] max-[760px]:[padding:25px_18px]"
              }
              aria-live="polite"
            >
              <span
                className={
                  "created-check [display:grid] [width:54px] [height:54px] [place-items:center] [margin:0_auto_20px] [border-radius:50%] [background:var(--hype-green-soft)] [color:var(--hype-green)]"
                }
              >
                <CheckCircle2 size={27} />
              </span>
              <span
                className={
                  "eyebrow [display:flex] [align-items:center] [gap:8px] [color:var(--hype-muted)] [font-size:10px] [font-weight:750] [letter-spacing:1.2px] max-[440px]:[font-size:10px]"
                }
              >
                <span
                  className={
                    "eyebrow-line [display:inline-block] [width:15px] [height:2px] [border-radius:2px] [background:var(--hype-pink)]"
                  }
                />
                OFFER READY
              </span>
              <h1 className="mt-3 text-3xl font-semibold">
                Offer draft created
              </h1>
              <p>
                Your terms for {values.creator} are ready to review before you
                share them.
              </p>
              <div
                className={
                  "created-summary [display:grid] [grid-template-columns:1fr_1.5fr] [gap:10px_15px] [padding:17px] [border:1px_solid_var(--hype-line)] [border-radius:7px] [background:var(--hype-surface2)] [text-align:left] [&_>_span]:[color:var(--hype-muted)] [&_>_span]:[font-size:10px] [&_>_span]:[font-weight:700] [&_>_span]:[letter-spacing:.5px] [&_>_strong]:[display:flex] [&_>_strong]:[flex-direction:column] [&_>_strong]:[gap:2px] [&_>_strong]:[color:var(--hype-text)] [&_>_strong]:[font-size:12px] [&_>_strong]:[font-weight:650] [&_small]:[color:var(--hype-muted)] [&_small]:[font-size:10px] [&_small]:[font-weight:400]"
                }
              >
                <span>OFFER REFERENCE</span>
                <strong>HC-2049</strong>
                <span>CREATOR</span>
                <strong>
                  {values.creator}{" "}
                  {values.handle && <small>{values.handle}</small>}
                </strong>
                <span>OFFER VALUE</span>
                <strong>{formattedAmount}</strong>
              </div>
              <div
                className={
                  "created-actions [display:flex] [justify-content:center] [gap:8px] [margin-top:21px] [&_.primary-button]:[min-height:37px] [&_.outline-button]:[min-height:37px] max-[440px]:[flex-direction:column-reverse] max-[440px]:[&_>_*]:[width:100%]"
                }
              >
                <Link
                  href="/brand/offers"
                  className={
                    "outline-button [display:inline-flex] [align-items:center] [justify-content:center] [gap:8px] [min-height:39px] [padding:0_14px] [border:1px_solid_transparent] [border-radius:7px] [font-size:14px] [font-weight:650] [transition:background_.15s_ease,_transform_.15s_ease] [border-color:var(--hype-line)] [background:var(--hype-surface)] [color:var(--hype-muted)] [&:hover]:[background:var(--hype-soft)]"
                  }
                >
                  Back to offers
                </Link>
                <button
                  className={
                    "primary-button [display:inline-flex] [align-items:center] [justify-content:center] [gap:8px] [min-height:39px] [padding:0_14px] [border:1px_solid_transparent] [border-radius:7px] [font-size:14px] [font-weight:650] [transition:background_.15s_ease,_transform_.15s_ease] [background:var(--hype-pink)] [color:white] [box-shadow:0_2px_4px_color-mix(in_srgb,var(--hype-pink)_15%,transparent)] [&:hover]:[background:var(--hype-pink2)] [&:hover]:[transform:translateY(-1px)]"
                  }
                  onClick={() => {
                    setCreated(false);
                    setValues(initialValues);
                  }}
                >
                  <FileText size={15} />
                  Create another offer
                </button>
              </div>
            </section>
          ) : (
            <>
              <div
                className={
                  "page-heading [display:flex] [align-items:flex-end] [justify-content:space-between] [gap:20px] [margin-bottom:27px] max-[760px]:[align-items:flex-start] max-[760px]:[margin-bottom:21px] max-[760px]:[&_>_.primary-button]:[min-height:35px] max-[760px]:[&_>_.primary-button]:[padding:0_10px] max-[760px]:[&_>_.primary-button]:[font-size:12px] max-[760px]:[&_>_.primary-button]:[white-space:nowrap] max-[440px]:[gap:9px] max-[440px]:[&_>_.primary-button]:[gap:5px] max-[440px]:[&_>_.primary-button]:[font-size:0] max-[440px]:[&_>_.primary-button_svg]:[width:18px] max-[440px]:[&_>_.primary-button_svg]:[height:18px] create-heading [align-items:center] [flex-wrap:wrap] [margin-bottom:23px] max-[760px]:[align-items:flex-start] max-[760px]:[gap:12px] max-[760px]:[&_.page-subtitle]:[max-width:430px]"
                }
              >
                <div>
                  <div
                    className={
                      "eyebrow [display:flex] [align-items:center] [gap:8px] [color:var(--hype-muted)] [font-size:10px] [font-weight:750] [letter-spacing:1.2px] max-[440px]:[font-size:10px]"
                    }
                  >
                    <span
                      className={
                        "eyebrow-line [display:inline-block] [width:15px] [height:2px] [border-radius:2px] [background:var(--hype-pink)]"
                      }
                    />
                    PARTNERSHIPS
                  </div>
                  <h1 className="mt-3 text-3xl font-semibold">
                    Create an offer
                  </h1>
                  <p
                    className={
                      "page-subtitle [margin:0] [color:var(--hype-muted)] [font-size:14px] max-[760px]:[max-width:410px] max-[760px]:[font-size:13px] max-[440px]:[max-width:260px] max-[440px]:[font-size:12px]"
                    }
                  >
                    Set clear expectations before you invite a creator to
                    collaborate.
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-end gap-3">
                <span
                  className={
                    "secure-tag [display:inline-flex] [align-items:center] [gap:6px] [padding:7px_9px] [border:1px_solid_var(--hype-line)] [border-radius:6px] [background:var(--hype-surface)] [color:var(--hype-muted)] [font-size:12px] [&_svg]:[color:var(--hype-muted)] max-[440px]:[padding:6px_7px] max-[440px]:[font-size:10px]"
                  }
                >
                  <LockKeyhole size={14} />
                  Secure draft
                </span>
                <Link href="/brand/offers" className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 py-2 text-sm font-semibold text-[var(--hype-text)] hover:border-[var(--hype-pink)]">
                  <ArrowLeft size={16} /> Back to offers
                </Link>
                </div>
              </div>

              <form
                className={
                  "create-offer-layout [display:grid] [grid-template-columns:minmax(0,_1.55fr)_minmax(260px,_.8fr)] [align-items:start] [gap:16px] max-[1100px]:[grid-template-columns:minmax(0,_1.35fr)_minmax(245px,_.85fr)] max-[1100px]:[gap:12px] max-[760px]:[grid-template-columns:1fr]"
                }
                onSubmit={submit}
              >
                <div
                  className={
                    "create-offer-fields [display:flex] [min-width:0] [flex-direction:column] [gap:13px] max-[760px]:[grid-row:2]"
                  }
                >
                  <section
                    className={
                      "create-section [border:1px_solid_var(--hype-line)] [border-radius:9px] [background:var(--hype-surface)] [padding:19px_20px] max-[1100px]:[padding:17px] max-[760px]:[padding:16px]"
                    }
                    aria-labelledby="creator-section-title"
                  >
                    <div
                      className={
                        "create-section-heading [display:flex] [align-items:center] [gap:10px] [margin-bottom:17px] [&_>_div]:[flex:1] [&_h2]:[margin:0] [&_h2]:[color:var(--hype-text)] [&_h2]:[font-size:14px] [&_h2]:[font-weight:680] [&_p]:[margin:2px_0_0] [&_p]:[color:var(--hype-muted)] [&_p]:[font-size:12px]"
                      }
                    >
                      <span
                        className={
                          "section-icon [display:grid] [width:32px] [height:32px] [flex:0_0_auto] [place-items:center] [border-radius:7px] [background:var(--hype-soft)] [color:var(--hype-pink2)]"
                        }
                      >
                        <Users size={17} />
                      </span>
                      <div>
                        <h2 id="creator-section-title">
                          Creator &amp; campaign
                        </h2>
                        <p>
                          Choose who this offer is for and where it belongs.
                        </p>
                      </div>
                    </div>
                    <div
                      className={
                        "create-fields-grid [display:grid] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [gap:14px_12px] max-[440px]:[grid-template-columns:1fr]"
                      }
                    >
                      <label
                        className={
                          "create-field [display:flex] [min-width:0] [flex-direction:column] [gap:6px] [color:var(--hype-text)] [font-size:12px] [font-weight:650] [&_>_span]:[display:flex] [&_>_span]:[align-items:center] [&_>_span]:[justify-content:space-between] [&_>_span]:[gap:8px] [&_>_span_b]:[color:var(--hype-muted)] [&_>_span_b]:[font-size:10px] [&_>_span_b]:[font-weight:500] [&_input]:[width:100%] [&_input]:[min-width:0] [&_input]:[border:1px_solid_var(--hype-line)] [&_input]:[border-radius:6px] [&_input]:[outline:0] [&_input]:[background:var(--hype-surface)] [&_input]:[color:var(--hype-text)] [&_input]:[font:inherit] [&_input]:[font-size:13px] [&_select]:[width:100%] [&_select]:[min-width:0] [&_select]:[border:1px_solid_var(--hype-line)] [&_select]:[border-radius:6px] [&_select]:[outline:0] [&_select]:[background:var(--hype-surface)] [&_select]:[color:var(--hype-text)] [&_select]:[font:inherit] [&_select]:[font-size:13px] [&_textarea]:[width:100%] [&_textarea]:[min-width:0] [&_textarea]:[border:1px_solid_var(--hype-line)] [&_textarea]:[border-radius:6px] [&_textarea]:[outline:0] [&_textarea]:[background:var(--hype-surface)] [&_textarea]:[color:var(--hype-text)] [&_textarea]:[font:inherit] [&_textarea]:[font-size:13px] [&_input]:[height:38px] [&_input]:[padding:0_10px] [&_select]:[height:38px] [&_select]:[padding:0_10px] [&_textarea]:[min-height:94px] [&_textarea]:[resize:vertical] [&_textarea]:[padding:10px] [&_textarea]:[line-height:1.55] [&_input:focus]:[border-color:var(--hype-pink)] [&_input:focus]:[box-shadow:0_0_0_3px_color-mix(in_srgb,var(--hype-pink)_12%,transparent)] [&_select:focus]:[border-color:var(--hype-pink)] [&_select:focus]:[box-shadow:0_0_0_3px_color-mix(in_srgb,var(--hype-pink)_12%,transparent)] [&_textarea:focus]:[border-color:var(--hype-pink)] [&_textarea:focus]:[box-shadow:0_0_0_3px_color-mix(in_srgb,var(--hype-pink)_12%,transparent)] [&_input::placeholder]:[color:var(--hype-muted)] [&_textarea::placeholder]:[color:var(--hype-muted)] [&_select]:[appearance:auto] [&_small]:[color:var(--hype-muted)] [&_small]:[font-size:10px] [&_small]:[font-weight:400]"
                        }
                      >
                        <span>
                          Creator name <b>Required</b>
                        </span>
                        <input
                          value={values.creator}
                          onChange={(event) =>
                            update("creator", event.target.value)
                          }
                          placeholder="e.g. Alex Morgan"
                          autoComplete="name"
                          required
                        />
                      </label>
                      <label
                        className={
                          "create-field [display:flex] [min-width:0] [flex-direction:column] [gap:6px] [color:var(--hype-text)] [font-size:12px] [font-weight:650] [&_>_span]:[display:flex] [&_>_span]:[align-items:center] [&_>_span]:[justify-content:space-between] [&_>_span]:[gap:8px] [&_>_span_b]:[color:var(--hype-muted)] [&_>_span_b]:[font-size:10px] [&_>_span_b]:[font-weight:500] [&_input]:[width:100%] [&_input]:[min-width:0] [&_input]:[border:1px_solid_var(--hype-line)] [&_input]:[border-radius:6px] [&_input]:[outline:0] [&_input]:[background:var(--hype-surface)] [&_input]:[color:var(--hype-text)] [&_input]:[font:inherit] [&_input]:[font-size:13px] [&_select]:[width:100%] [&_select]:[min-width:0] [&_select]:[border:1px_solid_var(--hype-line)] [&_select]:[border-radius:6px] [&_select]:[outline:0] [&_select]:[background:var(--hype-surface)] [&_select]:[color:var(--hype-text)] [&_select]:[font:inherit] [&_select]:[font-size:13px] [&_textarea]:[width:100%] [&_textarea]:[min-width:0] [&_textarea]:[border:1px_solid_var(--hype-line)] [&_textarea]:[border-radius:6px] [&_textarea]:[outline:0] [&_textarea]:[background:var(--hype-surface)] [&_textarea]:[color:var(--hype-text)] [&_textarea]:[font:inherit] [&_textarea]:[font-size:13px] [&_input]:[height:38px] [&_input]:[padding:0_10px] [&_select]:[height:38px] [&_select]:[padding:0_10px] [&_textarea]:[min-height:94px] [&_textarea]:[resize:vertical] [&_textarea]:[padding:10px] [&_textarea]:[line-height:1.55] [&_input:focus]:[border-color:var(--hype-pink)] [&_input:focus]:[box-shadow:0_0_0_3px_color-mix(in_srgb,var(--hype-pink)_12%,transparent)] [&_select:focus]:[border-color:var(--hype-pink)] [&_select:focus]:[box-shadow:0_0_0_3px_color-mix(in_srgb,var(--hype-pink)_12%,transparent)] [&_textarea:focus]:[border-color:var(--hype-pink)] [&_textarea:focus]:[box-shadow:0_0_0_3px_color-mix(in_srgb,var(--hype-pink)_12%,transparent)] [&_input::placeholder]:[color:var(--hype-muted)] [&_textarea::placeholder]:[color:var(--hype-muted)] [&_select]:[appearance:auto] [&_small]:[color:var(--hype-muted)] [&_small]:[font-size:10px] [&_small]:[font-weight:400]"
                        }
                      >
                        <span>Social handle</span>
                        <input
                          value={values.handle}
                          onChange={(event) =>
                            update("handle", event.target.value)
                          }
                          placeholder="@creatorhandle"
                          autoComplete="off"
                        />
                      </label>
                      <label
                        className={
                          "create-field [display:flex] [min-width:0] [flex-direction:column] [gap:6px] [color:var(--hype-text)] [font-size:12px] [font-weight:650] [&_>_span]:[display:flex] [&_>_span]:[align-items:center] [&_>_span]:[justify-content:space-between] [&_>_span]:[gap:8px] [&_>_span_b]:[color:var(--hype-muted)] [&_>_span_b]:[font-size:10px] [&_>_span_b]:[font-weight:500] [&_input]:[width:100%] [&_input]:[min-width:0] [&_input]:[border:1px_solid_var(--hype-line)] [&_input]:[border-radius:6px] [&_input]:[outline:0] [&_input]:[background:var(--hype-surface)] [&_input]:[color:var(--hype-text)] [&_input]:[font:inherit] [&_input]:[font-size:13px] [&_select]:[width:100%] [&_select]:[min-width:0] [&_select]:[border:1px_solid_var(--hype-line)] [&_select]:[border-radius:6px] [&_select]:[outline:0] [&_select]:[background:var(--hype-surface)] [&_select]:[color:var(--hype-text)] [&_select]:[font:inherit] [&_select]:[font-size:13px] [&_textarea]:[width:100%] [&_textarea]:[min-width:0] [&_textarea]:[border:1px_solid_var(--hype-line)] [&_textarea]:[border-radius:6px] [&_textarea]:[outline:0] [&_textarea]:[background:var(--hype-surface)] [&_textarea]:[color:var(--hype-text)] [&_textarea]:[font:inherit] [&_textarea]:[font-size:13px] [&_input]:[height:38px] [&_input]:[padding:0_10px] [&_select]:[height:38px] [&_select]:[padding:0_10px] [&_textarea]:[min-height:94px] [&_textarea]:[resize:vertical] [&_textarea]:[padding:10px] [&_textarea]:[line-height:1.55] [&_input:focus]:[border-color:var(--hype-pink)] [&_input:focus]:[box-shadow:0_0_0_3px_color-mix(in_srgb,var(--hype-pink)_12%,transparent)] [&_select:focus]:[border-color:var(--hype-pink)] [&_select:focus]:[box-shadow:0_0_0_3px_color-mix(in_srgb,var(--hype-pink)_12%,transparent)] [&_textarea:focus]:[border-color:var(--hype-pink)] [&_textarea:focus]:[box-shadow:0_0_0_3px_color-mix(in_srgb,var(--hype-pink)_12%,transparent)] [&_input::placeholder]:[color:var(--hype-muted)] [&_textarea::placeholder]:[color:var(--hype-muted)] [&_select]:[appearance:auto] [&_small]:[color:var(--hype-muted)] [&_small]:[font-size:10px] [&_small]:[font-weight:400] field-wide [grid-column:1_/_-1] max-[440px]:[grid-column:auto]"
                        }
                      >
                        <span>
                          Campaign <b>Required</b>
                        </span>
                        <select
                          value={values.campaign}
                          onChange={(event) =>
                            update("campaign", event.target.value)
                          }
                          required
                        >
                          <option>Summer in Motion</option>
                          <option>The Everyday Edit</option>
                          <option>Color Outside</option>
                          <option>New campaign</option>
                        </select>
                      </label>
                    </div>
                  </section>

                  <section
                    className={
                      "create-section [border:1px_solid_var(--hype-line)] [border-radius:9px] [background:var(--hype-surface)] [padding:19px_20px] max-[1100px]:[padding:17px] max-[760px]:[padding:16px]"
                    }
                    aria-labelledby="terms-section-title"
                  >
                    <div
                      className={
                        "create-section-heading [display:flex] [align-items:center] [gap:10px] [margin-bottom:17px] [&_>_div]:[flex:1] [&_h2]:[margin:0] [&_h2]:[color:var(--hype-text)] [&_h2]:[font-size:14px] [&_h2]:[font-weight:680] [&_p]:[margin:2px_0_0] [&_p]:[color:var(--hype-muted)] [&_p]:[font-size:12px]"
                      }
                    >
                      <span
                        className={
                          "section-icon [display:grid] [width:32px] [height:32px] [flex:0_0_auto] [place-items:center] [border-radius:7px] [background:var(--hype-soft)] [color:var(--hype-pink2)]"
                        }
                      >
                        <Handshake size={17} />
                      </span>
                      <div>
                        <h2 id="terms-section-title">Offer terms</h2>
                        <p>Outline the work, fee, and delivery timing.</p>
                      </div>
                    </div>
                    <div
                      className={
                        "create-fields-grid [display:grid] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [gap:14px_12px] max-[440px]:[grid-template-columns:1fr]"
                      }
                    >
                      <label
                        className={
                          "create-field [display:flex] [min-width:0] [flex-direction:column] [gap:6px] [color:var(--hype-text)] [font-size:12px] [font-weight:650] [&_>_span]:[display:flex] [&_>_span]:[align-items:center] [&_>_span]:[justify-content:space-between] [&_>_span]:[gap:8px] [&_>_span_b]:[color:var(--hype-muted)] [&_>_span_b]:[font-size:10px] [&_>_span_b]:[font-weight:500] [&_input]:[width:100%] [&_input]:[min-width:0] [&_input]:[border:1px_solid_var(--hype-line)] [&_input]:[border-radius:6px] [&_input]:[outline:0] [&_input]:[background:var(--hype-surface)] [&_input]:[color:var(--hype-text)] [&_input]:[font:inherit] [&_input]:[font-size:13px] [&_select]:[width:100%] [&_select]:[min-width:0] [&_select]:[border:1px_solid_var(--hype-line)] [&_select]:[border-radius:6px] [&_select]:[outline:0] [&_select]:[background:var(--hype-surface)] [&_select]:[color:var(--hype-text)] [&_select]:[font:inherit] [&_select]:[font-size:13px] [&_textarea]:[width:100%] [&_textarea]:[min-width:0] [&_textarea]:[border:1px_solid_var(--hype-line)] [&_textarea]:[border-radius:6px] [&_textarea]:[outline:0] [&_textarea]:[background:var(--hype-surface)] [&_textarea]:[color:var(--hype-text)] [&_textarea]:[font:inherit] [&_textarea]:[font-size:13px] [&_input]:[height:38px] [&_input]:[padding:0_10px] [&_select]:[height:38px] [&_select]:[padding:0_10px] [&_textarea]:[min-height:94px] [&_textarea]:[resize:vertical] [&_textarea]:[padding:10px] [&_textarea]:[line-height:1.55] [&_input:focus]:[border-color:var(--hype-pink)] [&_input:focus]:[box-shadow:0_0_0_3px_color-mix(in_srgb,var(--hype-pink)_12%,transparent)] [&_select:focus]:[border-color:var(--hype-pink)] [&_select:focus]:[box-shadow:0_0_0_3px_color-mix(in_srgb,var(--hype-pink)_12%,transparent)] [&_textarea:focus]:[border-color:var(--hype-pink)] [&_textarea:focus]:[box-shadow:0_0_0_3px_color-mix(in_srgb,var(--hype-pink)_12%,transparent)] [&_input::placeholder]:[color:var(--hype-muted)] [&_textarea::placeholder]:[color:var(--hype-muted)] [&_select]:[appearance:auto] [&_small]:[color:var(--hype-muted)] [&_small]:[font-size:10px] [&_small]:[font-weight:400] field-wide [grid-column:1_/_-1] max-[440px]:[grid-column:auto]"
                        }
                      >
                        <span>
                          Deliverables <b>Required</b>
                        </span>
                        <input
                          value={values.deliverables}
                          onChange={(event) =>
                            update("deliverables", event.target.value)
                          }
                          placeholder="e.g. 2 Reels · 3 Stories"
                          required
                        />
                        <small>Be specific about formats and quantity.</small>
                      </label>
                      <label
                        className={
                          "create-field [display:flex] [min-width:0] [flex-direction:column] [gap:6px] [color:var(--hype-text)] [font-size:12px] [font-weight:650] [&_>_span]:[display:flex] [&_>_span]:[align-items:center] [&_>_span]:[justify-content:space-between] [&_>_span]:[gap:8px] [&_>_span_b]:[color:var(--hype-muted)] [&_>_span_b]:[font-size:10px] [&_>_span_b]:[font-weight:500] [&_input]:[width:100%] [&_input]:[min-width:0] [&_input]:[border:1px_solid_var(--hype-line)] [&_input]:[border-radius:6px] [&_input]:[outline:0] [&_input]:[background:var(--hype-surface)] [&_input]:[color:var(--hype-text)] [&_input]:[font:inherit] [&_input]:[font-size:13px] [&_select]:[width:100%] [&_select]:[min-width:0] [&_select]:[border:1px_solid_var(--hype-line)] [&_select]:[border-radius:6px] [&_select]:[outline:0] [&_select]:[background:var(--hype-surface)] [&_select]:[color:var(--hype-text)] [&_select]:[font:inherit] [&_select]:[font-size:13px] [&_textarea]:[width:100%] [&_textarea]:[min-width:0] [&_textarea]:[border:1px_solid_var(--hype-line)] [&_textarea]:[border-radius:6px] [&_textarea]:[outline:0] [&_textarea]:[background:var(--hype-surface)] [&_textarea]:[color:var(--hype-text)] [&_textarea]:[font:inherit] [&_textarea]:[font-size:13px] [&_input]:[height:38px] [&_input]:[padding:0_10px] [&_select]:[height:38px] [&_select]:[padding:0_10px] [&_textarea]:[min-height:94px] [&_textarea]:[resize:vertical] [&_textarea]:[padding:10px] [&_textarea]:[line-height:1.55] [&_input:focus]:[border-color:var(--hype-pink)] [&_input:focus]:[box-shadow:0_0_0_3px_color-mix(in_srgb,var(--hype-pink)_12%,transparent)] [&_select:focus]:[border-color:var(--hype-pink)] [&_select:focus]:[box-shadow:0_0_0_3px_color-mix(in_srgb,var(--hype-pink)_12%,transparent)] [&_textarea:focus]:[border-color:var(--hype-pink)] [&_textarea:focus]:[box-shadow:0_0_0_3px_color-mix(in_srgb,var(--hype-pink)_12%,transparent)] [&_input::placeholder]:[color:var(--hype-muted)] [&_textarea::placeholder]:[color:var(--hype-muted)] [&_select]:[appearance:auto] [&_small]:[color:var(--hype-muted)] [&_small]:[font-size:10px] [&_small]:[font-weight:400]"
                        }
                      >
                        <span>
                          Offer amount <b>Required</b>
                        </span>
                        <div
                          className={
                            "amount-input [position:relative] [display:flex] [align-items:center] [&_>_span]:[position:absolute] [&_>_span]:[left:11px] [&_>_span]:[color:var(--hype-muted)] [&_>_span]:[font-size:13px] [&_>_span]:[font-weight:500] [&_input]:[padding-left:25px]"
                          }
                        >
                          <span>$</span>
                          <input
                            value={values.amount}
                            onChange={(event) =>
                              update("amount", event.target.value)
                            }
                            type="number"
                            min="1"
                            step="1"
                            placeholder="2,500"
                            required
                          />
                        </div>
                      </label>
                      <label
                        className={
                          "create-field [display:flex] [min-width:0] [flex-direction:column] [gap:6px] [color:var(--hype-text)] [font-size:12px] [font-weight:650] [&_>_span]:[display:flex] [&_>_span]:[align-items:center] [&_>_span]:[justify-content:space-between] [&_>_span]:[gap:8px] [&_>_span_b]:[color:var(--hype-muted)] [&_>_span_b]:[font-size:10px] [&_>_span_b]:[font-weight:500] [&_input]:[width:100%] [&_input]:[min-width:0] [&_input]:[border:1px_solid_var(--hype-line)] [&_input]:[border-radius:6px] [&_input]:[outline:0] [&_input]:[background:var(--hype-surface)] [&_input]:[color:var(--hype-text)] [&_input]:[font:inherit] [&_input]:[font-size:13px] [&_select]:[width:100%] [&_select]:[min-width:0] [&_select]:[border:1px_solid_var(--hype-line)] [&_select]:[border-radius:6px] [&_select]:[outline:0] [&_select]:[background:var(--hype-surface)] [&_select]:[color:var(--hype-text)] [&_select]:[font:inherit] [&_select]:[font-size:13px] [&_textarea]:[width:100%] [&_textarea]:[min-width:0] [&_textarea]:[border:1px_solid_var(--hype-line)] [&_textarea]:[border-radius:6px] [&_textarea]:[outline:0] [&_textarea]:[background:var(--hype-surface)] [&_textarea]:[color:var(--hype-text)] [&_textarea]:[font:inherit] [&_textarea]:[font-size:13px] [&_input]:[height:38px] [&_input]:[padding:0_10px] [&_select]:[height:38px] [&_select]:[padding:0_10px] [&_textarea]:[min-height:94px] [&_textarea]:[resize:vertical] [&_textarea]:[padding:10px] [&_textarea]:[line-height:1.55] [&_input:focus]:[border-color:var(--hype-pink)] [&_input:focus]:[box-shadow:0_0_0_3px_color-mix(in_srgb,var(--hype-pink)_12%,transparent)] [&_select:focus]:[border-color:var(--hype-pink)] [&_select:focus]:[box-shadow:0_0_0_3px_color-mix(in_srgb,var(--hype-pink)_12%,transparent)] [&_textarea:focus]:[border-color:var(--hype-pink)] [&_textarea:focus]:[box-shadow:0_0_0_3px_color-mix(in_srgb,var(--hype-pink)_12%,transparent)] [&_input::placeholder]:[color:var(--hype-muted)] [&_textarea::placeholder]:[color:var(--hype-muted)] [&_select]:[appearance:auto] [&_small]:[color:var(--hype-muted)] [&_small]:[font-size:10px] [&_small]:[font-weight:400]"
                        }
                      >
                        <span>
                          Delivery date <b>Required</b>
                        </span>
                        <div
                          className={
                            "date-input [position:relative] [display:flex] [align-items:center] [&_input]:[padding-right:34px] [&_svg]:[position:absolute] [&_svg]:[right:10px] [&_svg]:[color:var(--hype-muted)] [&_svg]:[pointer-events:none]"
                          }
                        >
                          <input
                            value={values.due}
                            onChange={(event) =>
                              update("due", event.target.value)
                            }
                            type="date"
                            required
                          />
                          <CalendarDays size={15} />
                        </div>
                      </label>
                      <label
                        className={
                          "create-field [display:flex] [min-width:0] [flex-direction:column] [gap:6px] [color:var(--hype-text)] [font-size:12px] [font-weight:650] [&_>_span]:[display:flex] [&_>_span]:[align-items:center] [&_>_span]:[justify-content:space-between] [&_>_span]:[gap:8px] [&_>_span_b]:[color:var(--hype-muted)] [&_>_span_b]:[font-size:10px] [&_>_span_b]:[font-weight:500] [&_input]:[width:100%] [&_input]:[min-width:0] [&_input]:[border:1px_solid_var(--hype-line)] [&_input]:[border-radius:6px] [&_input]:[outline:0] [&_input]:[background:var(--hype-surface)] [&_input]:[color:var(--hype-text)] [&_input]:[font:inherit] [&_input]:[font-size:13px] [&_select]:[width:100%] [&_select]:[min-width:0] [&_select]:[border:1px_solid_var(--hype-line)] [&_select]:[border-radius:6px] [&_select]:[outline:0] [&_select]:[background:var(--hype-surface)] [&_select]:[color:var(--hype-text)] [&_select]:[font:inherit] [&_select]:[font-size:13px] [&_textarea]:[width:100%] [&_textarea]:[min-width:0] [&_textarea]:[border:1px_solid_var(--hype-line)] [&_textarea]:[border-radius:6px] [&_textarea]:[outline:0] [&_textarea]:[background:var(--hype-surface)] [&_textarea]:[color:var(--hype-text)] [&_textarea]:[font:inherit] [&_textarea]:[font-size:13px] [&_input]:[height:38px] [&_input]:[padding:0_10px] [&_select]:[height:38px] [&_select]:[padding:0_10px] [&_textarea]:[min-height:94px] [&_textarea]:[resize:vertical] [&_textarea]:[padding:10px] [&_textarea]:[line-height:1.55] [&_input:focus]:[border-color:var(--hype-pink)] [&_input:focus]:[box-shadow:0_0_0_3px_color-mix(in_srgb,var(--hype-pink)_12%,transparent)] [&_select:focus]:[border-color:var(--hype-pink)] [&_select:focus]:[box-shadow:0_0_0_3px_color-mix(in_srgb,var(--hype-pink)_12%,transparent)] [&_textarea:focus]:[border-color:var(--hype-pink)] [&_textarea:focus]:[box-shadow:0_0_0_3px_color-mix(in_srgb,var(--hype-pink)_12%,transparent)] [&_input::placeholder]:[color:var(--hype-muted)] [&_textarea::placeholder]:[color:var(--hype-muted)] [&_select]:[appearance:auto] [&_small]:[color:var(--hype-muted)] [&_small]:[font-size:10px] [&_small]:[font-weight:400] field-wide [grid-column:1_/_-1] max-[440px]:[grid-column:auto]"
                        }
                      >
                        <span>Payment terms</span>
                        <select
                          value={values.payment}
                          onChange={(event) =>
                            update("payment", event.target.value)
                          }
                        >
                          <option>After content approval</option>
                          <option>50% upfront, 50% on approval</option>
                          <option>Net 15 after publication</option>
                          <option>Net 30 after publication</option>
                        </select>
                      </label>
                    </div>
                  </section>

                  <section
                    className={
                      "create-section [border:1px_solid_var(--hype-line)] [border-radius:9px] [background:var(--hype-surface)] [padding:19px_20px] max-[1100px]:[padding:17px] max-[760px]:[padding:16px]"
                    }
                    aria-labelledby="message-section-title"
                  >
                    <div
                      className={
                        "create-section-heading [display:flex] [align-items:center] [gap:10px] [margin-bottom:17px] [&_>_div]:[flex:1] [&_h2]:[margin:0] [&_h2]:[color:var(--hype-text)] [&_h2]:[font-size:14px] [&_h2]:[font-weight:680] [&_p]:[margin:2px_0_0] [&_p]:[color:var(--hype-muted)] [&_p]:[font-size:12px]"
                      }
                    >
                      <span
                        className={
                          "section-icon [display:grid] [width:32px] [height:32px] [flex:0_0_auto] [place-items:center] [border-radius:7px] [background:var(--hype-soft)] [color:var(--hype-pink2)]"
                        }
                      >
                        <Send size={16} />
                      </span>
                      <div>
                        <h2 id="message-section-title">Add a personal note</h2>
                        <p>Give the creator context for the opportunity.</p>
                      </div>
                      <span
                        className={
                          "optional-label [color:var(--hype-muted)] [font-size:10px] [font-weight:700] [letter-spacing:.7px]"
                        }
                      >
                        OPTIONAL
                      </span>
                    </div>
                    <label
                      className={
                        "create-field [display:flex] [min-width:0] [flex-direction:column] [gap:6px] [color:var(--hype-text)] [font-size:12px] [font-weight:650] [&_>_span]:[display:flex] [&_>_span]:[align-items:center] [&_>_span]:[justify-content:space-between] [&_>_span]:[gap:8px] [&_>_span_b]:[color:var(--hype-muted)] [&_>_span_b]:[font-size:10px] [&_>_span_b]:[font-weight:500] [&_input]:[width:100%] [&_input]:[min-width:0] [&_input]:[border:1px_solid_var(--hype-line)] [&_input]:[border-radius:6px] [&_input]:[outline:0] [&_input]:[background:var(--hype-surface)] [&_input]:[color:var(--hype-text)] [&_input]:[font:inherit] [&_input]:[font-size:13px] [&_select]:[width:100%] [&_select]:[min-width:0] [&_select]:[border:1px_solid_var(--hype-line)] [&_select]:[border-radius:6px] [&_select]:[outline:0] [&_select]:[background:var(--hype-surface)] [&_select]:[color:var(--hype-text)] [&_select]:[font:inherit] [&_select]:[font-size:13px] [&_textarea]:[width:100%] [&_textarea]:[min-width:0] [&_textarea]:[border:1px_solid_var(--hype-line)] [&_textarea]:[border-radius:6px] [&_textarea]:[outline:0] [&_textarea]:[background:var(--hype-surface)] [&_textarea]:[color:var(--hype-text)] [&_textarea]:[font:inherit] [&_textarea]:[font-size:13px] [&_input]:[height:38px] [&_input]:[padding:0_10px] [&_select]:[height:38px] [&_select]:[padding:0_10px] [&_textarea]:[min-height:94px] [&_textarea]:[resize:vertical] [&_textarea]:[padding:10px] [&_textarea]:[line-height:1.55] [&_input:focus]:[border-color:var(--hype-pink)] [&_input:focus]:[box-shadow:0_0_0_3px_color-mix(in_srgb,var(--hype-pink)_12%,transparent)] [&_select:focus]:[border-color:var(--hype-pink)] [&_select:focus]:[box-shadow:0_0_0_3px_color-mix(in_srgb,var(--hype-pink)_12%,transparent)] [&_textarea:focus]:[border-color:var(--hype-pink)] [&_textarea:focus]:[box-shadow:0_0_0_3px_color-mix(in_srgb,var(--hype-pink)_12%,transparent)] [&_input::placeholder]:[color:var(--hype-muted)] [&_textarea::placeholder]:[color:var(--hype-muted)] [&_select]:[appearance:auto] [&_small]:[color:var(--hype-muted)] [&_small]:[font-size:10px] [&_small]:[font-weight:400]"
                      }
                    >
                      <span>Message to creator</span>
                      <textarea
                        value={values.notes}
                        onChange={(event) =>
                          update("notes", event.target.value)
                        }
                        placeholder="Share what excites you about working together..."
                        rows={4}
                        maxLength={500}
                      />
                      <small
                        className={
                          "character-count [align-self:flex-end] [margin-top:-3px]"
                        }
                      >
                        {values.notes.length}/500
                      </small>
                    </label>
                  </section>

                  <div
                    className={
                      "secure-helper [display:flex] [align-items:center] [gap:7px] [padding:10px] [border-radius:6px] [background:var(--hype-soft)] [color:var(--hype-muted)] [font-size:10px] [&_svg]:[flex:0_0_auto] [&_svg]:[color:var(--hype-muted)] create-secure-helper [margin-top:1px] [padding:11px_12px] [border:1px_solid_var(--hype-line)] [background:var(--hype-green-soft)] [font-size:10px]"
                    }
                  >
                    <ShieldCheck size={16} />
                    <span>
                      Your offer is private until you choose to share it. Terms
                      can be edited before sending.
                    </span>
                  </div>
                  <div
                    className={
                      "create-form-actions [display:flex] [justify-content:flex-end] [gap:8px] [padding-top:3px] [&_.primary-button]:[min-height:39px] [&_.outline-button]:[min-height:39px] max-[440px]:[justify-content:stretch] max-[440px]:[&_>_*]:[flex:1] max-[440px]:[&_.primary-button]:[padding:0_9px] max-[440px]:[&_.primary-button]:[font-size:12px]"
                    }
                  >
                    <Link
                      href="/"
                      className={
                        "outline-button [display:inline-flex] [align-items:center] [justify-content:center] [gap:8px] [min-height:39px] [padding:0_14px] [border:1px_solid_transparent] [border-radius:7px] [font-size:14px] [font-weight:650] [transition:background_.15s_ease,_transform_.15s_ease] [border-color:var(--hype-line)] [background:var(--hype-surface)] [color:var(--hype-muted)] [&:hover]:[background:var(--hype-soft)]"
                      }
                    >
                      Cancel
                    </Link>
                    <button
                      type="submit"
                      className={
                        "primary-button [display:inline-flex] [align-items:center] [justify-content:center] [gap:8px] [min-height:39px] [padding:0_14px] [border:1px_solid_transparent] [border-radius:7px] [font-size:14px] [font-weight:650] [transition:background_.15s_ease,_transform_.15s_ease] [background:var(--hype-pink)] [color:white] [box-shadow:0_2px_4px_color-mix(in_srgb,var(--hype-pink)_15%,transparent)] [&:hover]:[background:var(--hype-pink2)] [&:hover]:[transform:translateY(-1px)]"
                      }
                    >
                      <Send size={15} />
                      Create offer draft
                    </button>
                  </div>
                </div>

                <aside
                  className={
                    "offer-preview [border:1px_solid_var(--hype-line)] [border-radius:9px] [background:var(--hype-surface)] [position:sticky] [top:82px] [padding:18px] max-[1100px]:[padding:15px] max-[760px]:[position:static] max-[760px]:[grid-row:1]"
                  }
                  aria-label="Offer preview"
                >
                  <div
                    className={
                      "preview-heading [display:flex] [align-items:center] [justify-content:space-between] [padding-bottom:14px] [border-bottom:1px_solid_var(--hype-line)] [&_h2]:[margin:4px_0_0] [&_h2]:[color:var(--hype-text)] [&_h2]:[font-size:14px] [&_h2]:[font-weight:680]"
                    }
                  >
                    <div>
                      <span
                        className={
                          "detail-kicker [color:var(--hype-muted)] [font-size:10px] [font-weight:750] [letter-spacing:1px]"
                        }
                      >
                        LIVE PREVIEW
                      </span>
                      <h2>Offer summary</h2>
                    </div>
                    <span
                      className={
                        "preview-live [display:inline-flex] [align-items:center] [gap:6px] [color:var(--hype-muted)] [font-size:10px] [font-weight:700] [letter-spacing:.7px] [color:var(--hype-green)] [font-size:10px] [&_span]:[width:6px] [&_span]:[height:6px] [&_span]:[border-radius:50%] [&_span]:[background:var(--hype-green)]"
                      }
                    >
                      <span />
                      LIVE
                    </span>
                  </div>
                  <div
                    className={
                      "preview-creator [display:flex] [align-items:center] [gap:10px] [padding:15px_0] [border-bottom:1px_solid_var(--hype-line)] [&_>_div]:[display:flex] [&_>_div]:[min-width:0] [&_>_div]:[flex-direction:column] [&_>_div]:[gap:2px] [&_strong]:[overflow:hidden] [&_strong]:[color:var(--hype-text)] [&_strong]:[font-size:13px] [&_strong]:[text-overflow:ellipsis] [&_strong]:[white-space:nowrap] [&_>_div_>_span]:[color:var(--hype-muted)] [&_>_div_>_span]:[font-size:10px]"
                    }
                  >
                    <span
                      className={
                        "creator-avatar [display:grid] [width:33px] [height:33px] [flex:0_0_auto] [place-items:center] [border:1px_solid_rgb(0_0_0_/_4%)] [border-radius:50%] [font-size:12px] [font-weight:700] [&.violet]:[background:var(--hype-soft)] [&.violet]:[color:var(--hype-pink2)] [&.blue]:[background:var(--hype-soft)] [&.blue]:[color:var(--hype-pink2)] [&.orange]:[background:var(--hype-soft)] [&.orange]:[color:var(--hype-pink2)] [&.green]:[background:var(--hype-green-soft)] [&.green]:[color:var(--hype-green)] [&.rose]:[background:var(--hype-soft)] [&.rose]:[color:var(--hype-pink2)] [&.slate]:[background:var(--hype-surface2)] [&.slate]:[color:var(--hype-muted)] [&.pink]:[background:var(--hype-soft)] [&.pink]:[color:var(--hype-pink2)] large-avatar [width:48px] [height:48px] [font-size:14px] violet"
                      }
                    >
                      {creatorInitials}
                    </span>
                    <div>
                      <strong>{values.creator || "Creator name"}</strong>
                      <span>{values.handle || "@creatorhandle"}</span>
                    </div>
                  </div>
                  <div
                    className={
                      "preview-campaign [display:flex] [flex-direction:column] [gap:4px] [padding:13px_0] [border-bottom:1px_solid_var(--hype-line)] [&_strong]:[color:var(--hype-text)] [&_strong]:[font-size:12px] [&_strong]:[font-weight:600] [&_strong]:[line-height:1.5] [&_strong]:[overflow-wrap:anywhere]"
                    }
                  >
                    <span
                      className={
                        "preview-label [color:var(--hype-muted)] [font-size:10px] [font-weight:700] [letter-spacing:.6px]"
                      }
                    >
                      CAMPAIGN
                    </span>
                    <strong>{values.campaign}</strong>
                  </div>
                  <div
                    className={
                      "preview-item [display:flex] [flex-direction:column] [gap:4px] [padding:13px_0] [border-bottom:1px_solid_var(--hype-line)] [&_strong]:[color:var(--hype-text)] [&_strong]:[font-size:12px] [&_strong]:[font-weight:600] [&_strong]:[line-height:1.5] [&_strong]:[overflow-wrap:anywhere]"
                    }
                  >
                    <span
                      className={
                        "preview-label [color:var(--hype-muted)] [font-size:10px] [font-weight:700] [letter-spacing:.6px]"
                      }
                    >
                      DELIVERABLES
                    </span>
                    <strong>
                      {values.deliverables || "Deliverables will appear here"}
                    </strong>
                  </div>
                  <div
                    className={
                      "preview-total [display:flex] [align-items:center] [justify-content:space-between] [padding:15px_0] [border-bottom:1px_solid_var(--hype-line)] [color:var(--hype-muted)] [font-size:12px] [&_strong]:[color:var(--hype-text)] [&_strong]:[font-size:21px] [&_strong]:[font-weight:700] [&_strong]:[letter-spacing:-.6px]"
                    }
                  >
                    <span>Creator fee</span>
                    <strong>{formattedAmount}</strong>
                  </div>
                  <div
                    className={
                      "preview-item [display:flex] [flex-direction:column] [gap:4px] [padding:13px_0] [border-bottom:1px_solid_var(--hype-line)] [&_strong]:[color:var(--hype-text)] [&_strong]:[font-size:12px] [&_strong]:[font-weight:600] [&_strong]:[line-height:1.5] [&_strong]:[overflow-wrap:anywhere]"
                    }
                  >
                    <span
                      className={
                        "preview-label [color:var(--hype-muted)] [font-size:10px] [font-weight:700] [letter-spacing:.6px]"
                      }
                    >
                      PAYMENT
                    </span>
                    <strong>{values.payment}</strong>
                  </div>
                  <div
                    className={
                      "preview-item [display:flex] [flex-direction:column] [gap:4px] [padding:13px_0] [border-bottom:1px_solid_var(--hype-line)] [&_strong]:[color:var(--hype-text)] [&_strong]:[font-size:12px] [&_strong]:[font-weight:600] [&_strong]:[line-height:1.5] [&_strong]:[overflow-wrap:anywhere]"
                    }
                  >
                    <span
                      className={
                        "preview-label [color:var(--hype-muted)] [font-size:10px] [font-weight:700] [letter-spacing:.6px]"
                      }
                    >
                      DELIVERY DATE
                    </span>
                    <strong>{values.due || "Choose a date"}</strong>
                  </div>
                  {values.notes && (
                    <div
                      className={
                        "preview-note [padding:13px_0] [border-bottom:1px_solid_var(--hype-line)] [&_p]:[margin:5px_0_0] [&_p]:[color:var(--hype-muted)] [&_p]:[font-size:12px] [&_p]:[line-height:1.6] [&_p]:[overflow-wrap:anywhere]"
                      }
                    >
                      <span
                        className={
                          "preview-label [color:var(--hype-muted)] [font-size:10px] [font-weight:700] [letter-spacing:.6px]"
                        }
                      >
                        PERSONAL NOTE
                      </span>
                      <p>{values.notes}</p>
                    </div>
                  )}
                  <div
                    className={
                      "preview-security [display:flex] [align-items:flex-start] [gap:7px] [margin-top:12px] [padding:10px] [border-radius:6px] [color:var(--hype-muted)] [background:var(--hype-green-soft)] [font-size:10px] [line-height:1.5] [&_svg]:[flex:0_0_auto] [&_svg]:[margin-top:1px]"
                    }
                  >
                    <LockKeyhole size={14} />
                    <span>Shared only with the people on this offer.</span>
                  </div>
                  <div
                    className={
                      "preview-hint [display:flex] [align-items:flex-start] [gap:7px] [margin-top:12px] [padding:10px] [border-radius:6px] [color:var(--hype-muted)] [background:var(--hype-green-soft)] [font-size:10px] [line-height:1.5] [&_svg]:[flex:0_0_auto] [&_svg]:[margin-top:1px] [color:var(--hype-muted)] [background:var(--hype-soft)]"
                    }
                  >
                    <Sparkles size={14} />
                    <span>Clear terms make great partnerships.</span>
                  </div>
                </aside>
              </form>
            </>
          )}
        </div>
      </section>
    </main>
  );
}

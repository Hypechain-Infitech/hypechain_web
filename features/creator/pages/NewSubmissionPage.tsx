"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { creatorSubmissions } from "@/features/creator/data/studio";

type MediaType = "video" | "image" | "carousel";
const fieldClass = "mt-2 w-full rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface2)] px-4 py-3 text-sm text-[var(--hype-text)] outline-none focus:border-[var(--hype-pink)]";

export default function NewSubmissionPage({ submissionId }: { submissionId?: string }) {
  const submission = creatorSubmissions.find((item) => item.id === submissionId && item.status === "Changes requested");
  const mediaType = submission?.versions?.[0]?.media?.type ?? submission?.media?.type ?? "video";
  const nextVersion = submission ? Number(submission.version.match(/\d+/)?.[0] ?? 0) + 1 : null;
  const [type, setType] = useState<MediaType>(mediaType);
  const [campaign, setCampaign] = useState(submission?.campaign ?? "");
  const [files, setFiles] = useState<File[]>([]);
  const [urls, setUrls] = useState<string[]>([]);
  const [caption, setCaption] = useState("");
  const [disclosure, setDisclosure] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState("");
  const previewUrls = useRef<string[]>([]);
  useEffect(() => () => previewUrls.current.forEach((url) => URL.revokeObjectURL(url)), []);
  function clearPreviews() { previewUrls.current.forEach((url) => URL.revokeObjectURL(url)); previewUrls.current = []; setUrls([]); }
  function selectFiles(selected: FileList | null) {
    const items = Array.from(selected ?? []);
    if (items.some((file) => !file.type.startsWith(type === "video" ? "video/" : "image/")) || (type !== "carousel" && items.length > 1)) {
      clearPreviews(); setFiles([]); setError("Choose files matching the selected content type."); return;
    }
    clearPreviews(); const previews = items.map((file) => URL.createObjectURL(file)); previewUrls.current = previews; setUrls(previews); setError(""); setFiles(items);
  }
  const checks = [
    { label: "Campaign selected", done: Boolean(campaign) },
    { label: type === "carousel" ? "Images selected" : "File selected", done: files.length > 0 },
    { label: "Caption included", done: Boolean(caption.trim()) },
    { label: "Disclosure included", done: Boolean(disclosure.trim()) },
    { label: "Campaign brief confirmed", done: confirmed },
  ];
  const campaigns = Array.from(new Set(creatorSubmissions.map((item) => item.campaign)));
  return <div className="min-h-[calc(100vh-72px)] bg-[var(--hype-bg)] px-5 pb-20 pt-9 text-[var(--hype-text)] md:px-9"><div className="mx-auto max-w-[1400px]">
    <header className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-[10px] font-bold uppercase text-[var(--hype-pink2)]">Studio</p><h1 className="mt-3 text-[30px] font-semibold leading-tight tracking-[-0.02em]">{submission ? `${submission.title} ? Version ${nextVersion}` : "New submission"}</h1><p className="mt-3 text-[13px] text-[var(--hype-muted)]">Creator workspace · All times in UTC</p></div><Link href="/creator/studio" className="rounded-lg border border-[var(--hype-line)] bg-[var(--hype-surface)] px-4 py-3 text-sm font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)]">Back to studio</Link></header>
    <div className="mt-7 flex flex-wrap items-center justify-between gap-4"><span className="rounded-md bg-[var(--hype-soft)] px-3 py-1.5 text-xs text-[var(--hype-amber)]">{submission ? `Draft preview ? Version ${nextVersion}` : "Draft preview"}</span><div className="flex flex-wrap gap-3"><button disabled className="cursor-not-allowed rounded-lg border border-[var(--hype-line)] px-8 py-3 text-[13px] font-semibold text-[var(--hype-muted)] opacity-50">Save draft</button><button disabled className="cursor-not-allowed rounded-lg bg-[var(--hype-pink)] px-8 py-3 text-[13px] font-semibold text-white opacity-50">Submit for review</button></div></div>
    <div className="mt-6 grid items-start gap-6 lg:grid-cols-[2fr_1fr]"><section className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6"><h2 className="text-xl font-semibold">Content &amp; caption</h2><p className="mt-3 text-[13px] text-[var(--hype-muted)]">Choose a campaign and prepare the content for review.</p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2"><label htmlFor="campaign" className="text-sm font-semibold">Campaign <span aria-hidden="true">*</span><select id="campaign" required value={campaign} onChange={(event) => setCampaign(event.target.value)} className={fieldClass}><option value="">Select a campaign</option>{campaigns.map((item) => <option key={item} value={item}>{item}</option>)}</select></label><label htmlFor="media-type" className="text-sm font-semibold">Content type <span aria-hidden="true">*</span><select id="media-type" value={type} onChange={(event) => { setType(event.target.value as MediaType); clearPreviews(); setFiles([]); setError(""); }} className={fieldClass}><option value="video">Video</option><option value="image">Single image</option><option value="carousel">Image carousel</option></select></label></div>
      <div className="mt-7 rounded-xl bg-[var(--hype-surface2)] p-5"><label htmlFor="media-files" className="block text-sm font-semibold">Choose {type === "carousel" ? "images" : type === "image" ? "an image" : "a video"}</label><input key={type} id="media-files" type="file" accept={type === "video" ? "video/*" : "image/*"} multiple={type === "carousel"} onChange={(event) => selectFiles(event.target.files)} className="mt-4 block w-full text-sm text-[var(--hype-muted)] file:mr-4 file:rounded-lg file:border-0 file:bg-[var(--hype-soft)] file:px-4 file:py-2 file:text-[var(--hype-pink2)]" />{error && <p role="alert" className="mt-3 text-sm text-[var(--hype-amber)]">{error}</p>}{files.length > 0 && <p className="mt-3 text-xs text-[var(--hype-muted)]">{files.map((file) => file.name).join(", ")}</p>}</div>
      {urls.length > 0 && <div className="mt-7"><h3 className="text-sm font-semibold">Preview</h3>{type === "video" ? <video controls src={urls[0]} className="mt-4 max-h-[500px] w-full rounded-lg bg-black" /> : <div className="mt-4 grid gap-4 sm:grid-cols-2">{urls.map((url, index) => <div key={url}><Image src={url} alt={`Selected image ${index + 1}`} width={800} height={800} unoptimized className="max-h-80 w-full rounded-lg object-contain" /><p className="mt-2 text-xs text-[var(--hype-muted)]">{files[index]?.name}</p></div>)}</div>}</div>}
      <label htmlFor="caption" className="mt-8 block text-sm font-semibold">Caption *</label><textarea id="caption" required value={caption} onChange={(event) => setCaption(event.target.value)} placeholder="Write your caption..." className={`${fieldClass} min-h-28 resize-y`} /><label htmlFor="disclosure" className="mt-7 block text-sm font-semibold">Disclosure *</label><input id="disclosure" required value={disclosure} onChange={(event) => setDisclosure(event.target.value)} placeholder="e.g. Paid partnership · #ad" className={fieldClass} /><label className="mt-8 flex items-start gap-2 text-sm"><input type="checkbox" checked={confirmed} onChange={(event) => setConfirmed(event.target.checked)} className="mt-0.5 accent-[var(--hype-pink)]" />This content follows the campaign brief and approved claims.</label><p className="mt-9 text-xs leading-5 text-[var(--hype-muted)]">Files stay in this browser for preview. Draft saving and submission for review are not connected yet.</p>
    </section><aside className="rounded-xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 lg:min-h-[460px]"><h2 className="text-xl font-semibold">Ready for review</h2><ul className="mt-9 space-y-5">{checks.map((check) => <li key={check.label} className={`text-sm ${check.done ? "text-[var(--hype-green)]" : "text-[var(--hype-muted)]"}`}><span aria-hidden="true">{check.done ? "✓" : "○"}</span> <span className="sr-only">{check.done ? "Complete: " : "Incomplete: "}</span>{check.label}</li>)}</ul><p className="mt-20 text-[13px] leading-5 text-[var(--hype-muted)]">Brand approval is still required. These checks do not approve your content or verify media specifications.</p></aside></div>
  </div></div>;
}

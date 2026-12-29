"use client";

import { useId, useRef, useState } from "react";

import { business, mailHref, smsHref, telHref, TEXT_A_PHOTO } from "@/data/business";

import { CameraIcon, PhoneIcon, TextIcon, TickIcon } from "./Icons";

const MAX_PHOTOS = 5;
const MAX_EDGE = 1600;
const MAX_TOTAL = 4 * 1024 * 1024; // stays under the hosting platform's request limit

type Shot = { id: string; name: string; blob: Blob; url: string };
type State = "idle" | "sending" | "accepted" | "sent" | "not-connected" | "error";

/** Shrinks a photo on the visitor's device to MAX_EDGE px JPEG, so phone photos upload quickly. */
async function shrink(file: File): Promise<Blob> {
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, MAX_EDGE / Math.max(bmp.width, bmp.height));
    const w = Math.round(bmp.width * scale);
    const h = Math.round(bmp.height * scale);
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    canvas.getContext("2d")!.drawImage(bmp, 0, 0, w, h);
    bmp.close();
    return await new Promise<Blob>((res, rej) => canvas.toBlob((b) => (b ? res(b) : rej(new Error("encode"))), "image/jpeg", 0.8));
  } catch {
    return file; // a format this browser can't draw: send it as is
  }
}

/** One short shake. The CSS keeps it still under reduced motion. */
function shake(el: Element | null | undefined) {
  if (!el) return;
  el.classList.remove("shake");
  void (el as HTMLElement).offsetWidth; // restart it if it's still running
  el.classList.add("shake");
  el.addEventListener("animationend", () => el.classList.remove("shake"), { once: true });
}

export function QuoteForm() {
  const [shots, setShots] = useState<Shot[]>([]);
  const [state, setState] = useState<State>("idle");
  const [note, setNote] = useState("");
  const fileInput = useRef<HTMLInputElement>(null);
  const sendButton = useRef<HTMLButtonElement>(null);
  const uid = useId();

  async function addPhotos(files: FileList | null) {
    if (!files?.length) return;
    const room = MAX_PHOTOS - shots.length;
    const picked = Array.from(files).filter((f) => f.type.startsWith("image/") || /\.(heic|heif)$/i.test(f.name));
    const next: Shot[] = [];
    for (const f of picked.slice(0, Math.max(0, room))) {
      const blob = await shrink(f);
      next.push({ id: `${f.name}-${f.size}-${Math.random().toString(36).slice(2)}`, name: f.name, blob, url: URL.createObjectURL(blob) });
    }
    setShots((s) => [...s, ...next]);
    setNote(picked.length > room ? `Up to ${MAX_PHOTOS} photos. The first ${Math.max(0, room)} were added.` : "");
    if (fileInput.current) fileInput.current.value = "";
  }

  function remove(id: string) {
    setShots((s) => {
      const gone = s.find((x) => x.id === id);
      if (gone) URL.revokeObjectURL(gone.url);
      return s.filter((x) => x.id !== id);
    });
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.delete("photos");
    let total = 0;
    for (const s of shots) {
      total += s.blob.size;
      data.append("photos", s.blob, s.name.replace(/\.(heic|heif|png|webp)$/i, ".jpg"));
    }
    if (total > MAX_TOTAL) {
      setState("error");
      setNote("The photos are too large to send together. Remove one or two, or text them instead.");
      shake(sendButton.current);
      return;
    }
    setState("sending");
    setNote("");
    try {
      const res = await fetch("/api/quote", { method: "POST", body: data });
      if (res.ok) {
        setState("accepted");
        await new Promise((r) => setTimeout(r, 700)); // the tick, before the thank-you replaces the form
        setState("sent");
        form.reset();
        shots.forEach((s) => URL.revokeObjectURL(s.url));
        setShots([]);
      } else if (res.status === 503) {
        setState("not-connected");
        shake(sendButton.current);
      } else {
        const body = (await res.json().catch(() => null)) as { error?: string } | null;
        setState("error");
        setNote(body?.error ?? "Something went wrong sending the form.");
        shake(sendButton.current);
      }
    } catch {
      setState("error");
      setNote("The form couldn't reach us. Check your connection, or call or text instead.");
      shake(sendButton.current);
    }
  }

  if (state === "sent") {
    return (
      <div role="status" className="border-l-4 border-green bg-plaster p-6">
        <p className="font-display text-2xl font-semibold">Thanks, it&rsquo;s on its way.</p>
        <p className="mt-2">Our hours are {business.hoursShort}. If it&rsquo;s easier, you can always call or text {business.phone}.</p>
      </div>
    );
  }

  const field = "mt-1.5 block w-full min-h-12 border border-rule bg-plaster px-3 py-2 text-[1.0625rem] text-ink placeholder:text-muted focus:border-green";

  return (
    <form onSubmit={submit} onInvalidCapture={(e) => shake((e.target as HTMLElement).parentElement)} className="space-y-5" aria-describedby={`${uid}-req`}>
      <p id={`${uid}-req`} className="text-[0.9375rem] text-muted">
        Fields marked <span aria-hidden="true">*</span>
        <span className="sr-only">required</span> are required. The estimate is free.
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-name`} className="font-semibold">
            Name <span aria-hidden="true">*</span>
          </label>
          <input id={`${uid}-name`} name="name" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor={`${uid}-phone`} className="font-semibold">
            Phone <span aria-hidden="true">*</span>
          </label>
          <input id={`${uid}-phone`} name="phone" type="tel" required autoComplete="tel" inputMode="tel" className={field} />
        </div>
      </div>

      <div>
        <label htmlFor={`${uid}-email`} className="font-semibold">
          Email
        </label>
        <input id={`${uid}-email`} name="email" type="email" autoComplete="email" className={field} />
      </div>

      <div>
        <label htmlFor={`${uid}-address`} className="font-semibold">
          Address of the job <span aria-hidden="true">*</span>
        </label>
        <input id={`${uid}-address`} name="address" required autoComplete="street-address" aria-describedby={`${uid}-address-help`} className={field} />
        <p id={`${uid}-address-help`} className="mt-1 text-[0.9375rem] text-muted">
          Street and town, so we know where the wall is.
        </p>
      </div>

      <div>
        <label htmlFor={`${uid}-message`} className="font-semibold">
          What needs fixing?
        </label>
        <textarea
          id={`${uid}-message`}
          name="message"
          rows={4}
          className={`${field} min-h-28`}
          placeholder="Water-damaged ceiling, chimney mortar, stucco cracks…"
        />
      </div>

      {/* Photos */}
      <fieldset>
        <legend className="font-semibold">Photos of the damage</legend>
        <p id={`${uid}-photo-help`} className="mt-1 text-[0.9375rem] text-muted">
          Up to {MAX_PHOTOS}. One close up, one of the whole wall helps most.
        </p>
        <input
          ref={fileInput}
          id={`${uid}-photos`}
          name="photos"
          type="file"
          accept="image/*"
          multiple
          className="sr-only"
          aria-describedby={`${uid}-photo-help`}
          onChange={(e) => addPhotos(e.target.files)}
          disabled={shots.length >= MAX_PHOTOS}
        />
        <label htmlFor={`${uid}-photos`} className={`btn btn-ghost mt-3 cursor-pointer ${shots.length >= MAX_PHOTOS ? "pointer-events-none opacity-50" : ""}`}>
          <CameraIcon />
          {shots.length ? "Add more photos" : "Add photos"}
        </label>
        {shots.length > 0 && (
          <ul className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5" aria-label="Photos to send">
            {shots.map((s, i) => (
              <li key={s.id} className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.url} alt={`Photo ${i + 1}: ${s.name}`} className="aspect-square w-full border border-rule object-cover" />
                <button
                  type="button"
                  onClick={() => remove(s.id)}
                  className="mt-1 inline-flex min-h-11 w-full items-center justify-center text-[0.875rem] font-semibold text-green underline underline-offset-4"
                >
                  Remove<span className="sr-only"> photo {i + 1}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </fieldset>

      {/* Spam trap: hidden from people, left empty */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${uid}-website`}>Leave this empty</label>
        <input id={`${uid}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-3 pt-2 xs:flex-row xs:items-center">
        <button ref={sendButton} type="submit" className="btn btn-primary min-w-[15rem] text-[1.0625rem]" disabled={state === "sending" || state === "accepted"}>
          {state === "accepted" && <TickIcon />}
          {state === "accepted" ? "Sent" : state === "sending" ? "Sending…" : "Send for a free estimate"}
        </button>
      </div>

      <div aria-live="polite" className="min-h-6">
        {note && state !== "not-connected" && <p className={state === "error" ? "font-semibold text-sepia-ink" : "text-muted"}>{note}</p>}
        {state === "not-connected" && (
          <div className="border-l-4 border-sepia bg-plaster p-5">
            <p className="font-semibold">The form couldn&rsquo;t send just now.</p>
            <p className="mt-1">
              Please call, text your photos or email {business.email} instead.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a href={telHref} className="btn btn-primary">
                <PhoneIcon />
                Call {business.phone}
              </a>
              <a href={smsHref(TEXT_A_PHOTO)} className="btn btn-ghost">
                <TextIcon />
                Text a photo
              </a>
              <a href={mailHref} className="btn btn-ghost">
                Email us
              </a>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}

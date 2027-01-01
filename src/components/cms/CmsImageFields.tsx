"use client";

import { useEffect, useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type Notify = (t: { type: "success" | "error"; message: string }) => void;

/** Uploads one file to the media library and returns its public URL. */
async function uploadFile(file: File): Promise<string> {
  const form = new FormData();
  form.append("file", file);
  const res = await fetch("/api/cms/media/upload", { method: "POST", body: form });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json?.error ?? "Upload failed");
  return json.media.url as string;
}

/** A gallery value is stored as one image link per line. */
export function galleryToList(value: string): string[] {
  return (value ?? "")
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
}

/* ───────────────────────────── Thumbnail ───────────────────────────── */

function Thumb({ src, className = "" }: { src: string; className?: string }) {
  const [broken, setBroken] = useState(false);
  useEffect(() => setBroken(false), [src]);

  if (!src) {
    return (
      <div className={`flex items-center justify-center bg-neutral-100 text-[11px] text-neutral-400 font-bricolage ${className}`}>
        No image
      </div>
    );
  }
  if (broken) {
    return (
      <div className={`flex items-center justify-center bg-red-50 px-2 text-center text-[11px] text-red-500 font-bricolage ${className}`}>
        Image not found
      </div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt="" onError={() => setBroken(true)} className={`object-cover bg-neutral-100 ${className}`} />
  );
}

/* ──────────────────────────── Media picker ──────────────────────────── */

type MediaItem = { id: string; url: string; fileName: string; contentType?: string };

function MediaPicker({
  multiple,
  onPick,
  onClose,
}: {
  multiple?: boolean;
  onPick: (urls: string[]) => void;
  onClose: () => void;
}) {
  const [items, setItems] = useState<MediaItem[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [picked, setPicked] = useState<string[]>([]);

  useEffect(() => {
    fetch("/api/cms/media")
      .then(async (r) => {
        const j = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(j?.error ?? "Could not load the media library");
        const all = (j.items ?? []) as MediaItem[];
        setItems(all.filter((m) => !m.contentType || m.contentType.startsWith("image/")));
      })
      .catch((e) => setError(e.message));
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const shown = (items ?? []).filter((m) => !q || m.fileName?.toLowerCase().includes(q.toLowerCase()));

  function toggle(url: string) {
    if (!multiple) {
      onPick([url]);
      return;
    }
    setPicked((p) => (p.includes(url) ? p.filter((u) => u !== url) : [...p, url]));
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
      <div
        className="flex max-h-[85vh] w-full max-w-4xl flex-col rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Choose from media library"
      >
        <div className="flex items-center justify-between gap-4 border-b border-neutral-100 px-6 py-4">
          <div>
            <h3 className="font-semibold text-neutral-900 font-bricolage">Media library</h3>
            <p className="text-xs text-neutral-500 font-bricolage">
              {multiple ? "Click photos to select them, then add." : "Click a photo to use it."}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search file name" className="w-48" />
            <Button type="button" variant="outline" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {error ? (
            <p className="text-sm text-red-500 font-bricolage">{error}</p>
          ) : !items ? (
            <p className="text-sm text-neutral-400 font-bricolage">Loading…</p>
          ) : shown.length === 0 ? (
            <p className="text-sm text-neutral-400 font-bricolage">
              No images yet. Use “Upload” to add one — it will appear here for reuse.
            </p>
          ) : (
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5">
              {shown.map((m) => {
                const n = picked.indexOf(m.url);
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => toggle(m.url)}
                    title={m.fileName}
                    className={`group relative overflow-hidden rounded-xl border-2 text-left transition ${
                      n >= 0 ? "border-[#9A6648]" : "border-transparent hover:border-neutral-300"
                    }`}
                  >
                    <Thumb src={m.url} className="aspect-square w-full" />
                    {n >= 0 && (
                      <span className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#9A6648] text-xs font-semibold text-white">
                        {n + 1}
                      </span>
                    )}
                    <span className="block truncate px-1.5 py-1 text-[11px] text-neutral-500 font-bricolage">{m.fileName}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {multiple && (
          <div className="flex items-center justify-end gap-2 border-t border-neutral-100 px-6 py-4">
            <span className="mr-auto text-xs text-neutral-500 font-bricolage">{picked.length} selected</span>
            <Button type="button" disabled={picked.length === 0} onClick={() => onPick(picked)}>
              Add {picked.length || ""} photo{picked.length === 1 ? "" : "s"}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ──────────────────────────── Single image ──────────────────────────── */

export function CmsImageField({
  value,
  onChange,
  disabled,
  placeholder,
  notify,
}: {
  value: string;
  onChange: (v: string) => void;
  disabled?: boolean;
  placeholder?: string;
  notify: Notify;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [picking, setPicking] = useState(false);

  async function onFile(file?: File) {
    if (!file) return;
    setBusy(true);
    try {
      onChange(await uploadFile(file));
      notify({ type: "success", message: "Image uploaded — remember to Save" });
    } catch (e: any) {
      notify({ type: "error", message: e?.message ?? "Upload failed" });
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
      <a
        href={value || undefined}
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full shrink-0 overflow-hidden rounded-xl border border-neutral-200 sm:w-40"
        title={value ? "Open full size" : undefined}
      >
        <Thumb src={value} className="aspect-[4/3] w-full" />
      </a>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <Input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder ?? "Paste an image link, upload, or choose from the library"}
          disabled={disabled}
        />
        <div className="flex flex-wrap gap-2">
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => onFile(e.target.files?.[0])} />
          <Button type="button" variant="outline" disabled={disabled || busy} onClick={() => fileRef.current?.click()}>
            {busy ? "Uploading…" : "Upload"}
          </Button>
          <Button type="button" variant="outline" disabled={disabled} onClick={() => setPicking(true)}>
            Media library
          </Button>
          {value && (
            <Button type="button" variant="ghost" disabled={disabled} onClick={() => onChange("")}>
              Remove
            </Button>
          )}
        </div>
      </div>
      {picking && (
        <MediaPicker
          onClose={() => setPicking(false)}
          onPick={([url]) => {
            onChange(url);
            setPicking(false);
          }}
        />
      )}
    </div>
  );
}

/* ─────────────────────────── Photo gallery ─────────────────────────── */

export function CmsGalleryField({
  value,
  onChange,
  disabled,
  notify,
}: {
  value: string;
  onChange: (v: string) => void;
  disabled?: boolean;
  notify: Notify;
}) {
  const list = galleryToList(value);
  const set = (next: string[]) => onChange(next.join("\n"));
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(0);
  const [picking, setPicking] = useState(false);
  const [link, setLink] = useState("");

  async function onFiles(files: FileList | null) {
    if (!files?.length) return;
    const all = Array.from(files);
    setBusy(all.length);
    const added: string[] = [];
    for (const f of all) {
      try {
        added.push(await uploadFile(f));
      } catch (e: any) {
        notify({ type: "error", message: `${f.name}: ${e?.message ?? "upload failed"}` });
      }
      setBusy((b) => b - 1);
    }
    if (added.length) {
      set([...list, ...added]);
      notify({ type: "success", message: `${added.length} photo${added.length > 1 ? "s" : ""} added — remember to Save` });
    }
    if (fileRef.current) fileRef.current.value = "";
  }

  function move(i: number, d: number) {
    const j = i + d;
    if (j < 0 || j >= list.length) return;
    const next = [...list];
    [next[i], next[j]] = [next[j], next[i]];
    set(next);
  }

  return (
    <div className="rounded-xl border border-neutral-200 p-3">
      {list.length === 0 ? (
        <p className="px-1 py-3 text-sm text-neutral-400 font-bricolage">No photos yet.</p>
      ) : (
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
          {list.map((src, i) => (
            <div key={`${src}-${i}`} className="group relative overflow-hidden rounded-lg border border-neutral-200 bg-white">
              <Thumb src={src} className="aspect-[4/5] w-full" />
              <span className="absolute left-1.5 top-1.5 rounded-full bg-black/55 px-1.5 text-[10px] font-semibold text-white">{i + 1}</span>
              {!disabled && (
                <div className="absolute inset-x-0 bottom-0 flex justify-between bg-gradient-to-t from-black/60 to-transparent p-1.5 pt-5 opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
                  <div className="flex gap-1">
                    <IconBtn label="Move earlier" onClick={() => move(i, -1)} disabled={i === 0}>
                      ←
                    </IconBtn>
                    <IconBtn label="Move later" onClick={() => move(i, 1)} disabled={i === list.length - 1}>
                      →
                    </IconBtn>
                  </div>
                  <IconBtn label="Remove photo" danger onClick={() => set(list.filter((_, k) => k !== i))}>
                    ✕
                  </IconBtn>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {!disabled && (
        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-neutral-100 pt-3">
          <input ref={fileRef} type="file" accept="image/*" multiple className="hidden" onChange={(e) => onFiles(e.target.files)} />
          <Button type="button" variant="outline" disabled={busy > 0} onClick={() => fileRef.current?.click()}>
            {busy > 0 ? `Uploading ${busy}…` : "Upload photos"}
          </Button>
          <Button type="button" variant="outline" onClick={() => setPicking(true)}>
            Media library
          </Button>
          <form
            className="flex min-w-[240px] flex-1 gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (!link.trim()) return;
              set([...list, link.trim()]);
              setLink("");
            }}
          >
            <Input value={link} onChange={(e) => setLink(e.target.value)} placeholder="…or paste an image link" className="flex-1" />
            <Button type="submit" variant="outline" disabled={!link.trim()}>
              Add
            </Button>
          </form>
        </div>
      )}

      {picking && (
        <MediaPicker
          multiple
          onClose={() => setPicking(false)}
          onPick={(urls) => {
            set([...list, ...urls]);
            setPicking(false);
          }}
        />
      )}
    </div>
  );
}

function IconBtn({
  children,
  label,
  onClick,
  disabled,
  danger,
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
  disabled?: boolean;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      disabled={disabled}
      className={`flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-[12px] leading-none text-neutral-800 shadow disabled:opacity-30 ${
        danger ? "hover:bg-red-500 hover:text-white" : "hover:bg-white"
      }`}
    >
      {children}
    </button>
  );
}

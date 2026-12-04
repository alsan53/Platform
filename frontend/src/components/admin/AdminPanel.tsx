"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  CalendarDays,
  Check,
  LogOut,
  Pencil,
  Plus,
  Save,
  ShieldCheck,
  Trash2,
  X,
} from "lucide-react";
import Link from "next/link";
import type { Event, EventCategory, EventsResponse } from "@/types/event";
import { Button } from "@/components/ui/button";

interface EventForm {
  slug: string;
  title: string;
  tagline: string;
  category: EventCategory;
  description: string;
  fullDescription: string;
  startDate: string;
  endDate: string;
  timeLabel: string;
  venue: string;
  city: string;
  country: string;
  priceLabel: string;
  imageUrl: string;
  imageAlt: string;
  websiteUrl: string;
  organizer: string;
  tags: string;
  speakers: string;
  schedule: string;
  featured: boolean;
}

const EMPTY_FORM: EventForm = {
  slug: "",
  title: "",
  tagline: "",
  category: "technology",
  description: "",
  fullDescription: "",
  startDate: "",
  endDate: "",
  timeLabel: "",
  venue: "",
  city: "",
  country: "",
  priceLabel: "",
  imageUrl: "",
  imageAlt: "",
  websiteUrl: "",
  organizer: "",
  tags: "",
  speakers: "[]",
  schedule: "[]",
  featured: false,
};

const inputClass =
  "mt-2 w-full rounded-lg border border-white/10 bg-slate-950/80 px-3 py-2.5 text-sm text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/10";
const labelClass = "block text-xs font-medium text-slate-300";

function dateToInput(value: string): string {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return "";
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 16);
}

function eventToForm(event: Event): EventForm {
  return {
    slug: event.slug,
    title: event.title,
    tagline: event.tagline,
    category: event.category,
    description: event.description,
    fullDescription: event.fullDescription.join("\n"),
    startDate: dateToInput(event.startDate),
    endDate: dateToInput(event.endDate),
    timeLabel: event.timeLabel,
    venue: event.venue,
    city: event.city,
    country: event.country,
    priceLabel: event.priceLabel ?? "",
    imageUrl: event.imageUrl,
    imageAlt: event.imageAlt,
    websiteUrl: event.websiteUrl,
    organizer: event.organizer,
    tags: event.tags.join(", "),
    speakers: JSON.stringify(
      event.speakers.map(({ name, role }) => ({ name, role })),
      null,
      2,
    ),
    schedule: JSON.stringify(event.schedule, null, 2),
    featured: event.featured,
  };
}

async function responseError(response: Response): Promise<string> {
  const body: unknown = await response.json().catch(() => null);
  if (
    body &&
    typeof body === "object" &&
    "error" in body &&
    typeof body.error === "string"
  ) {
    return body.error;
  }
  return `Request failed (${response.status}).`;
}

function parseJsonArray<T>(value: string, label: string): T[] {
  const parsed: unknown = JSON.parse(value);
  if (!Array.isArray(parsed)) throw new Error(`${label} must be a JSON array.`);
  return parsed as T[];
}

export default function AdminPanel() {
  const [authenticated, setAuthenticated] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [password, setPassword] = useState("");
  const [events, setEvents] = useState<readonly Event[]>([]);
  const [form, setForm] = useState<EventForm>(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadEvents = useCallback(async () => {
    const response = await fetch("/api/events", {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });
    if (!response.ok) throw new Error(await responseError(response));
    const result = (await response.json()) as EventsResponse;
    setEvents(result.events);
  }, []);

  useEffect(() => {
    let active = true;
    void fetch("/api/admin/session", { cache: "no-store" })
      .then(async (response) => {
        if (response.status === 401) return false;
        if (!response.ok) throw new Error(await responseError(response));
        return true;
      })
      .then(async (hasSession) => {
        if (!active) return;
        setAuthenticated(hasSession);
        if (hasSession) await loadEvents();
      })
      .catch((cause: unknown) => {
        if (active) {
          setError(
            cause instanceof Error ? cause.message : "Tidak dapat memeriksa sesi admin.",
          );
        }
      })
      .finally(() => {
        if (active) setCheckingSession(false);
      });
    return () => {
      active = false;
    };
  }, [loadEvents]);

  function updateField<Key extends keyof EventForm>(
    key: Key,
    value: EventForm[Key],
  ) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    try {
      const response = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!response.ok) throw new Error(await responseError(response));
      setPassword("");
      setAuthenticated(true);
      await loadEvents();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Gagal memuat event.");
    }
  }

  async function handleLogout() {
    setError("");
    try {
      const response = await fetch("/api/admin/session", { method: "DELETE" });
      if (!response.ok) throw new Error(await responseError(response));
      setAuthenticated(false);
      setEvents([]);
      setForm(EMPTY_FORM);
      setEditingId(null);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Gagal keluar dari admin.");
    }
  }

  function startEditing(event: Event) {
    setForm(eventToForm(event));
    setEditingId(event.id);
    setMessage("");
    setError("");
    document.getElementById("event-form")?.scrollIntoView({ behavior: "smooth" });
  }

  function startCreating() {
    setForm(EMPTY_FORM);
    setEditingId(null);
    setMessage("");
    setError("");
    document.getElementById("event-form")?.scrollIntoView({ behavior: "smooth" });
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSaving(true);
    setError("");
    setMessage("");
    try {
      const payload = {
        ...form,
        startDate: new Date(form.startDate).toISOString(),
        endDate: new Date(form.endDate).toISOString(),
        priceLabel: form.priceLabel.trim() || null,
        fullDescription: form.fullDescription
          .split("\n")
          .map((item) => item.trim())
          .filter(Boolean),
        tags: form.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
        speakers: parseJsonArray(form.speakers, "Speakers"),
        schedule: parseJsonArray(form.schedule, "Schedule"),
      };
      const response = await fetch(
        editingId ? `/api/events/${encodeURIComponent(editingId)}` : "/api/events",
        {
          method: editingId ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );
      if (!response.ok) throw new Error(await responseError(response));
      await loadEvents();
      setForm(EMPTY_FORM);
      setEditingId(null);
      setMessage(editingId ? "Event berhasil diperbarui." : "Event berhasil ditambahkan.");
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Periksa kembali format data event.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete(event: Event) {
    if (!window.confirm(`Hapus event "${event.title}"? Tindakan ini tidak dapat dibatalkan.`)) {
      return;
    }
    setError("");
    setMessage("");
    try {
      const response = await fetch(`/api/events/${encodeURIComponent(event.id)}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error(await responseError(response));
      setEvents((current) => current.filter((item) => item.id !== event.id));
      if (editingId === event.id) {
        setEditingId(null);
        setForm(EMPTY_FORM);
      }
      setMessage("Event berhasil dihapus.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Gagal menghapus event.");
    }
  }

  if (checkingSession) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 text-sm text-cyan-200">
        Memeriksa akses admin...
      </main>
    );
  }

  if (!authenticated) {
    return (
      <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4 py-12">
        <div className="cyber-grid pointer-events-none absolute inset-0 opacity-50" />
        <form
          onSubmit={handleLogin}
          className="relative w-full max-w-md rounded-2xl border border-cyan-400/20 bg-slate-900/80 p-8 shadow-[0_0_70px_rgba(34,211,238,0.1)] backdrop-blur-xl"
        >
          <Link
            href="/"
            className="mb-10 inline-flex items-center gap-2 text-xs text-slate-400 transition hover:text-cyan-300"
          >
            <ArrowLeft className="size-4" /> Kembali ke YUEVENT
          </Link>
          <div className="mb-6 flex size-12 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
            <ShieldCheck className="size-6" />
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-300">
            Admin access
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-white">
            Kelola event
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            Masukkan kata sandi admin untuk mengelola katalog YUEVENT.
          </p>
          <label className={`${labelClass} mt-7`}>
            Kata sandi admin
            <input
              autoComplete="current-password"
              className={inputClass}
              onChange={(event) => setPassword(event.target.value)}
              required
              type="password"
              value={password}
            />
          </label>
          {error && <p role="alert" className="mt-4 text-sm text-rose-300">{error}</p>}
          <Button className="mt-6 w-full" type="submit">
            Masuk ke admin
          </Button>
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-100 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <Link href="/" className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-cyan-300">
              <ArrowLeft className="size-4" /> YUEVENT
            </Link>
            <h1 className="mt-3 font-display text-3xl font-bold text-white">Admin event</h1>
            <p className="mt-1 text-sm text-slate-400">Tambah, ubah, dan hapus event katalog.</p>
          </div>
          <Button onClick={handleLogout} type="button" variant="outline">
            <LogOut className="size-4" /> Keluar
          </Button>
        </header>

        {error && <p role="alert" className="mb-4 rounded-lg border border-rose-400/20 bg-rose-400/5 p-3 text-sm text-rose-200">{error}</p>}
        {message && <p role="status" className="mb-4 rounded-lg border border-emerald-400/20 bg-emerald-400/5 p-3 text-sm text-emerald-200">{message}</p>}

        <section className="mb-10">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-semibold text-white">Katalog event</h2>
              <p className="mt-1 text-xs text-slate-500">{events.length} event tersimpan di database</p>
            </div>
            <Button onClick={startCreating} type="button">
              <Plus className="size-4" /> Tambah event
            </Button>
          </div>
          {events.length === 0 ? (
            <div className="rounded-xl border border-dashed border-white/15 p-8 text-center text-sm text-slate-400">
              Belum ada event di database. Tambahkan event pertama melalui formulir di bawah.
            </div>
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {events.map((event) => (
                <article key={event.id} className="flex items-start gap-4 rounded-xl border border-white/10 bg-slate-900/60 p-4">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-300">
                    <CalendarDays className="size-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-semibold text-white">{event.title}</h3>
                    <p className="mt-1 truncate font-mono text-[11px] text-slate-500">
                      {event.category} · {event.startDate.slice(0, 10)} · {event.slug}
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-1">
                    <Button aria-label={`Edit ${event.title}`} onClick={() => startEditing(event)} size="iconSm" type="button" variant="ghost">
                      <Pencil className="size-4" />
                    </Button>
                    <Button aria-label={`Delete ${event.title}`} onClick={() => void handleDelete(event)} size="iconSm" type="button" variant="ghost">
                      <Trash2 className="size-4 text-rose-300" />
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <form
          id="event-form"
          onSubmit={handleSave}
          className="rounded-2xl border border-white/10 bg-slate-900/60 p-5 sm:p-8"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-semibold text-white">
                {editingId ? "Edit event" : "Event baru"}
              </h2>
              <p className="mt-1 text-xs text-slate-500">Kolom bertanda * wajib diisi.</p>
            </div>
            {editingId && (
              <Button onClick={startCreating} type="button" variant="ghost">
                <X className="size-4" /> Batal edit
              </Button>
            )}
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <Field label="Judul *"><input className={inputClass} onChange={(e) => updateField("title", e.target.value)} required value={form.title} /></Field>
            <Field label="Slug *"><input className={inputClass} onChange={(e) => updateField("slug", e.target.value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""))} placeholder="contoh-event-2026" required value={form.slug} /></Field>
            <Field label="Kategori *">
              <select className={inputClass} onChange={(e) => updateField("category", e.target.value as EventCategory)} value={form.category}>
                <option value="technology">Technology</option><option value="music">Music</option><option value="business">Business</option><option value="gaming">Gaming</option><option value="design">Design</option>
              </select>
            </Field>
            <Field label="Tagline *"><input className={inputClass} onChange={(e) => updateField("tagline", e.target.value)} required value={form.tagline} /></Field>
            <Field label="Penyelenggara *"><input className={inputClass} onChange={(e) => updateField("organizer", e.target.value)} required value={form.organizer} /></Field>
            <Field label="Label waktu *"><input className={inputClass} onChange={(e) => updateField("timeLabel", e.target.value)} placeholder="09:00 – 17:00 WIB" required value={form.timeLabel} /></Field>
            <Field label="Mulai *"><input className={inputClass} onChange={(e) => updateField("startDate", e.target.value)} required type="datetime-local" value={form.startDate} /></Field>
            <Field label="Selesai *"><input className={inputClass} onChange={(e) => updateField("endDate", e.target.value)} required type="datetime-local" value={form.endDate} /></Field>
            <Field label="Harga (opsional)"><input className={inputClass} onChange={(e) => updateField("priceLabel", e.target.value)} placeholder="Gratis / Rp 250.000" value={form.priceLabel} /></Field>
            <Field label="Venue *"><input className={inputClass} onChange={(e) => updateField("venue", e.target.value)} required value={form.venue} /></Field>
            <Field label="Kota *"><input className={inputClass} onChange={(e) => updateField("city", e.target.value)} required value={form.city} /></Field>
            <Field label="Negara *"><input className={inputClass} onChange={(e) => updateField("country", e.target.value)} required value={form.country} /></Field>
            <Field label="URL website resmi *"><input className={inputClass} placeholder="https://..." required type="url" onChange={(e) => updateField("websiteUrl", e.target.value)} value={form.websiteUrl} /></Field>
            <Field label="URL/path gambar *"><input className={inputClass} placeholder="/images/events/event.jpg" required onChange={(e) => updateField("imageUrl", e.target.value)} value={form.imageUrl} /></Field>
            <Field label="Teks alternatif gambar *"><input className={inputClass} onChange={(e) => updateField("imageAlt", e.target.value)} required value={form.imageAlt} /></Field>
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <Field label="Deskripsi singkat *"><textarea className={inputClass} onChange={(e) => updateField("description", e.target.value)} required rows={3} value={form.description} /></Field>
            <Field label="Deskripsi lengkap * (satu paragraf per baris)"><textarea className={inputClass} onChange={(e) => updateField("fullDescription", e.target.value)} required rows={3} value={form.fullDescription} /></Field>
            <Field label="Tags (pisahkan dengan koma)"><input className={inputClass} onChange={(e) => updateField("tags", e.target.value)} placeholder="Teknologi, Networking, AI" value={form.tags} /></Field>
            <label className={`${labelClass} flex items-center gap-3 self-end rounded-lg border border-white/10 p-4`}>
              <input checked={form.featured} className="size-4 accent-cyan-400" onChange={(e) => updateField("featured", e.target.checked)} type="checkbox" />
              Tampilkan sebagai event unggulan
            </label>
            <JsonField
              label="Speakers (JSON array)"
              onChange={(value) => updateField("speakers", value)}
              placeholder={'[{"name":"Nama","role":"Pembicara"}]'}
              value={form.speakers}
            />
            <JsonField
              label="Jadwal (JSON array)"
              onChange={(value) => updateField("schedule", value)}
              placeholder={'[{"time":"09:00","title":"Pembukaan","description":"Sambutan"}]'}
              value={form.schedule}
            />
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Button disabled={isSaving} type="submit">
              {isSaving ? <Check className="size-4 animate-pulse" /> : <Save className="size-4" />}
              {isSaving ? "Menyimpan..." : editingId ? "Simpan perubahan" : "Tambah event"}
            </Button>
            <Button onClick={startCreating} type="button" variant="outline">Kosongkan formulir</Button>
          </div>
        </form>
      </div>
    </main>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className={labelClass}>{label}{children}</label>;
}

function JsonField({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <Field label={label}>
      <textarea
        className={`${inputClass} font-mono text-xs`}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        rows={5}
        value={value}
      />
    </Field>
  );
}

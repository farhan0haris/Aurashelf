"use client";

import { useEffect, useState } from "react";
import {useRouter} from "next/navigation";
import {saveItem,readCover} from "@/lib/browser-library";
import {parseInput} from "@/lib/parse";
import Link from "next/link";

import type { ShelfItem } from "@/lib/items";
import { GENRES, MOODS, STATUSES, type ItemType } from "@/lib/constants";
import { StarsInput } from "./rating";

interface ItemFormProps {
  item?: ShelfItem;
  title: string;
  subtitle: string;
}

const FIELD_CLASS =
  "w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-foreground transition-colors placeholder:text-muted focus:border-accent";

export function ItemForm({ item, title, subtitle }: ItemFormProps) {
  const router=useRouter();
  const [state,setState]=useState<{error:string}|null>(null);
  const [pending,setPending]=useState(false);
  const [type, setType] = useState<ItemType>(item?.type ?? "book");
  const [rating, setRating] = useState<number>(item?.rating ?? 0);
  const [coverUrl, setCoverUrl] = useState(item?.coverUrl?.startsWith("data:image/") ? "" : item?.coverUrl ?? "");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const hasFile = selectedFile !== null;
  const [preview, setPreview] = useState<string | null>(
    typeof item?.coverUrl === "string" && item.coverUrl.startsWith("/")
      ? item.coverUrl
      : item?.coverUrl
        ? item.coverUrl
        : null,
  );
  const [removeCover, setRemoveCover] = useState(false);

  // Keep object URLs scoped to their selected file, and release them on replacement.
  useEffect(() => {
    if (!selectedFile) return;
    const url = URL.createObjectURL(selectedFile);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [selectedFile]);

  function onFileSelected(file: File | null) {
    setSelectedFile(file);
    if (file) {
      setRemoveCover(false);
    } else {
      setPreview(coverUrl || (removeCover ? null : item?.coverUrl ?? null));
    }
  }

  async function submit(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault();if(pending)return;
    const data=new FormData(e.currentTarget);setPending(true);setState(null);
    try {
      const parsed=parseInput(data);if("error" in parsed)throw new Error(parsed.error);
      const cover=selectedFile?await readCover(selectedFile):removeCover?null:parsed.input.coverUrl??(item?.coverUrl?.startsWith("data:image/")?item.coverUrl:null);
      const saved=saveItem({...parsed.input,coverUrl:cover},item?.id);
      router.push("/shelf/"+saved.id);
    } catch(err){setState({error:err instanceof Error?err.message:"Unable to save story."});}
    finally{setPending(false);}
  }

  const showRemoveCover = Boolean(item?.coverUrl) && !hasFile;

  return (
    <form onSubmit={submit} className="lotus-form">
      <div className="mb-6">
        <Link
          href={item ? `/shelf/${item.id}` : "/shelf"}
          className="text-sm text-muted hover:text-foreground"
        >
          &larr; Back
        </Link>
        <span className="lotus-kicker mt-4 block">03 / THE STORY CARD</span><h1 className="mt-2">{title}</h1>
        <p className="mt-1 text-muted">{subtitle}</p>
      </div>

      {state?.error && (
        <div
          role="alert"
          className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
        >
          {state.error}
        </div>
      )}

      <div className="lotus-form-panel flex flex-col gap-6 border border-border bg-card p-5 sm:p-8">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium" htmlFor="title">
            Title <span className="text-red-500">*</span>
          </label>
          <input
            id="title"
            name="title"
            type="text"
            required
            maxLength={200}
            defaultValue={item?.title}
            placeholder="e.g. The Midnight Library"
            className={FIELD_CLASS}
          />
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium">Type</span>
          <div className="grid grid-cols-2 gap-3">
            {(
              [
                { value: "book", label: "Book", emoji: "\u{1F4D6}" },
                { value: "movie", label: "Movie", emoji: "\u{1F3AC}" },
              ] as const
            ).map((t) => (
              <button
                key={t.value}
                type="button"
                onClick={() => setType(t.value)}
                aria-pressed={type === t.value}
                className={
                  type === t.value
                    ? "flex items-center justify-center gap-2 rounded-xl border-2 border-accent bg-accent/10 px-4 py-3 text-sm font-medium transition-colors"
                    : "flex items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-medium text-muted transition-colors hover:border-accent/60"
                }
              >
                <span aria-hidden="true">{t.emoji}</span>
                {t.label}
              </button>
            ))}
          </div>
          <input type="hidden" name="type" value={type} />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium" htmlFor="genre">
              Genre
            </label>
            <select
              id="genre"
              name="genre"
              defaultValue={item?.genre ?? ""}
              className={FIELD_CLASS}
            >
              <option value="">None</option>
              {GENRES.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium" htmlFor="mood">
              Mood
            </label>
            <select
              id="mood"
              name="mood"
              defaultValue={item?.mood ?? ""}
              className={FIELD_CLASS}
            >
              <option value="">No mood</option>
              {MOODS.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.emoji} {m.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium">Rating</span>
            <div className="flex items-center rounded-xl border border-border bg-background px-3.5 py-2.5">
              <StarsInput value={rating} onChange={setRating} />
              <span className="ml-auto text-sm text-muted">
                {rating > 0 ? `${rating}/5` : "Tap to rate"}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium" htmlFor="status">
              Status
            </label>
            <select
              id="status"
              name="status"
              defaultValue={item?.status ?? "want"}
              className={FIELD_CLASS}
            >
              {STATUSES.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <fieldset className="flex flex-col gap-4">
          <legend className="text-sm font-medium">Cover</legend>

          <div className="flex items-start gap-4">
            {preview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={preview}
                alt="Cover preview"
                className="h-32 w-auto max-w-[7rem] shrink-0 rounded-lg border border-border object-cover"
              />
            ) : (
              <div className="flex h-32 w-[7rem] shrink-0 items-center justify-center rounded-lg border border-dashed border-border text-2xl text-muted">
                <span aria-hidden="true">{"\u{1F5BC}\u{FE0F}"}</span>
              </div>
            )}

            <div className="flex w-full flex-col gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-muted" htmlFor="coverUrl">
                  Image URL (optional)
                </label>
                <input
                  id="coverUrl"
                  name="coverUrl"
                  type="url"
                  value={coverUrl}
                  disabled={hasFile}
                  onChange={(e) => {
                    setCoverUrl(e.target.value);
                    setRemoveCover(false);
                    setPreview(e.target.value || (item?.coverUrl?.startsWith("data:image/") ? item.coverUrl : null));
                  }}
                  placeholder={item?.coverUrl?.startsWith("data:image/") ? "Current uploaded cover retained" : "https://…"}
                  className={`${FIELD_CLASS} ${hasFile ? "opacity-50" : ""}`}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-muted" htmlFor="coverFile">
                  Or upload an image
                </label>
                <input
                  id="coverFile"
                  name="coverFile"
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/gif,image/avif"
                  onChange={(e) => onFileSelected(e.target.files?.[0] ?? null)}
                  className={`${FIELD_CLASS} file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-border file:px-3 file:py-1 file:text-sm file:font-medium file:text-foreground`}
                />
              </div>

              {showRemoveCover && (
                <label className="flex cursor-pointer items-center gap-2 text-sm text-muted">
                  <input
                    type="checkbox"
                    name="removeCover"
                    checked={removeCover}
                    onChange={(e) => {
                      setRemoveCover(e.target.checked);
                      if (e.target.checked) setPreview(null);
                      else setPreview(coverUrl || item?.coverUrl || null);
                    }}
                    className="h-4 w-4 rounded border-border accent-[var(--accent)]"
                  />
                  Remove current cover
                </label>
              )}
            </div>
          </div>
        </fieldset>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium" htmlFor="notes">
            Notes
          </label>
          <textarea
            id="notes"
            name="notes"
            rows={4}
            maxLength={4000}
            defaultValue={item?.notes ?? ""}
            placeholder="Your thoughts, highlights, memories…"
            className={`${FIELD_CLASS} resize-y`}
          />
        </div>

        <label className="flex cursor-pointer items-center gap-2 text-sm">
          <input
            type="checkbox"
            name="favorite"
            defaultChecked={item?.favorite ?? false}
            className="h-4 w-4 rounded border-border accent-[var(--accent)]"
          />
          Mark as a favorite
        </label>

        <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href={item ? `/shelf/${item.id}` : "/shelf"}
            className="text-center text-sm text-muted hover:text-foreground"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={pending}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {pending
              ? "Saving…"
              : item
                ? "Save changes"
                : "Add to shelf"}
          </button>
        </div>
      </div>
    </form>
  );
}
"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";
import { InstrumentArt, type ArtKind } from "./instrument-art";
import { cn } from "@/lib/utils";

type Img = { url: string; alt: string; isPlaceholder: boolean };

export function ProductGallery({
  title,
  images,
  fallbackKind,
}: {
  title: string;
  images: Img[];
  fallbackKind: ArtKind;
}) {
  const [active, setActive] = useState(0);
  const dlg = useRef<HTMLDialogElement>(null);
  const current = images[active];

  return (
    <div>
      <div className="media-frame relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-line bg-surface sm:aspect-square">
        {current ? (
          <>
            <Image
              src={current.url}
              alt={current.alt || title}
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="block h-full w-full object-contain p-4 sm:p-6"
            />
            <button
              type="button"
              onClick={() => dlg.current?.showModal()}
              aria-label="Zoom image"
              className="absolute right-3 bottom-3 inline-flex h-10 items-center gap-1.5 rounded-md border border-line bg-white px-3 text-sm font-semibold text-navy hover:bg-surface"
            >
              <ZoomIn className="h-4 w-4" aria-hidden="true" />
              Zoom
            </button>
          </>
        ) : (
          <InstrumentArt kind={fallbackKind} className="p-10" />
        )}
      </div>
      {!current ? (
        <p className="mt-2 text-xs text-muted">
          Illustrative graphic. Studio photography is added once approved.
        </p>
      ) : current.isPlaceholder ? (
        <p className="mt-2 text-xs text-muted">Placeholder image.</p>
      ) : null}

      {images.length > 1 ? (
        <ul className="mt-3 grid grid-cols-5 gap-2">
          {images.map((img, i) => (
            <li key={img.url}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show image ${i + 1}`}
                aria-current={i === active}
                className={cn(
                  "relative block aspect-square w-full overflow-hidden rounded-md border bg-surface",
                  i === active ? "border-teal border-2" : "border-line",
                )}
              >
                <Image
                  src={img.url}
                  alt=""
                  fill
                  sizes="96px"
                  className="object-contain p-1"
                />
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      {current ? (
        <dialog
          ref={dlg}
          aria-label={`${title} enlarged image`}
          onClick={(e) => {
            if (e.target === dlg.current) dlg.current?.close();
          }}
          className="m-auto max-h-[92dvh] w-[min(92vw,56rem)] rounded-lg bg-white p-0 backdrop:bg-navy/70"
        >
          <button
            type="button"
            onClick={() => dlg.current?.close()}
            aria-label="Close zoom"
            className="absolute top-3 right-3 z-10 rounded-md bg-white p-2 text-navy shadow hover:bg-surface"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="relative aspect-square max-h-[88dvh] w-full">
            <Image
              src={current.url}
              alt={current.alt || title}
              fill
              sizes="90vw"
              className="object-contain p-4"
            />
          </div>
        </dialog>
      ) : null}
    </div>
  );
}

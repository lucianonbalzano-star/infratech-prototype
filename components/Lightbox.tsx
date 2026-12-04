"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { ImagePlaceholder, buttonClass } from "@/components/ui";

export function ImageGallery({ images }: { images: string[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const step = (direction: number) => setIndex((i) => (i + direction + images.length) % images.length);

  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((image, i) => (
          <li key={image}>
            <button
              type="button"
              aria-haspopup="dialog"
              aria-label={`Open image ${i + 1} of ${images.length}`}
              onClick={() => {
                setIndex(i);
                dialog.current?.showModal();
              }}
              className="block w-full"
            >
              <ImagePlaceholder label={image} />
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        aria-label="Image viewer"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
        className="m-auto w-[min(960px,calc(100%-32px))] bg-white p-4"
      >
        <div className="mb-3 flex items-center justify-between">
          <p aria-live="polite" className="text-sm font-medium">
            Image {index + 1} of {images.length}
          </p>
          <button type="button" aria-label="Close image viewer" onClick={() => dialog.current?.close()} className="flex size-11 items-center justify-center">
            <X aria-hidden className="size-5" />
          </button>
        </div>
        <ImagePlaceholder label={images[index]} />
        <div className="mt-3 flex justify-between">
          <button type="button" onClick={() => step(-1)} className={buttonClass("secondary")}>
            <ArrowLeft aria-hidden className="size-4" /> Previous
          </button>
          <button type="button" onClick={() => step(1)} className={buttonClass("secondary")}>
            Next <ArrowRight aria-hidden className="size-4" />
          </button>
        </div>
      </dialog>
    </>
  );
}

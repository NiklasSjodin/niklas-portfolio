"use client";

import Image from "next/image";
import { useRef } from "react";
import { X } from "lucide-react";
import type { ProjectImage } from "@/types/project";

type ZoomableImageProps = {
  image: ProjectImage;
  priority: boolean;
  sizes: string;
  className: string;
};

/**
 * A screenshot that opens at full size in a modal dialog when clicked. On
 * small screens the image is wider than the viewport and can be panned, so
 * the zoom is actually useful there.
 * The native <dialog> handles focus trapping and closing with Escape;
 * clicking the backdrop or the close button closes it too.
 */
export function ZoomableImage({ image, priority, sizes, className }: ZoomableImageProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="group block w-full cursor-zoom-in rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          priority={priority}
          sizes={sizes}
          className={className}
        />
        <span className="sr-only">Open full size</span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label={image.alt}
        onClick={(event) => {
          // A click on the dialog element itself (not its content) is the backdrop.
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="m-auto max-h-[95dvh] max-w-[95vw] overflow-auto rounded-lg border border-border bg-background p-0 backdrop:bg-black/80"
      >
        <form method="dialog" className="fixed top-4 right-4 z-10">
          <button
            type="submit"
            aria-label="Close"
            className="rounded-full border border-border bg-background/90 p-2 text-text transition-colors hover:text-champagne focus-visible:outline-2 focus-visible:outline-ring"
          >
            <X aria-hidden size={18} strokeWidth={1.5} />
          </button>
        </form>
        {/* Full-resolution original: the point of the dialog is legible detail. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image.src}
          alt=""
          width={image.width}
          height={image.height}
          loading="lazy"
          className="block h-auto w-[220vw] max-w-none md:w-[min(1600px,95vw)]"
        />
      </dialog>
    </>
  );
}

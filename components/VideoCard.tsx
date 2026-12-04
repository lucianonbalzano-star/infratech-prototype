import { Play } from "lucide-react";
import type { Video } from "@/lib/types";
import { IllustrativeTag, ImagePlaceholder } from "@/components/ui";

/** Presentation only. The caller decides whether it is wrapped in a link or a button. */
export function VideoCardBody({ video }: { video: Video }) {
  return (
    <>
      <span className="relative block">
        <ImagePlaceholder label={`Image: video still, ${video.title.toLowerCase()}`} className="aspect-video" />
        <span aria-hidden className="absolute bottom-3 right-3 flex size-10 items-center justify-center rounded-full bg-ink text-white">
          <Play className="size-4" />
        </span>
      </span>
      <span className="mt-4 flex flex-wrap items-center gap-2 text-sm text-muted">
        {video.length} <IllustrativeTag />
      </span>
      <span className="h3 mt-1 block underline-offset-4 group-hover:underline">{video.title}</span>
      <span className="mt-2 block text-sm text-muted">{video.summary}</span>
    </>
  );
}

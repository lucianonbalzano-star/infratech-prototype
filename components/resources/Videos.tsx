"use client";

import { Suspense, useRef, useState } from "react";
import { X } from "lucide-react";
import { Chip, IllustrativeTag, ImagePlaceholder, Section, buttonClass } from "@/components/ui";
import { VideoCardBody } from "@/components/VideoCard";
import { videoAudiences, videos, videoTopics } from "@/content/videos";
import type { Video } from "@/lib/types";
import { useUrlState, type UrlValues } from "@/lib/useUrlState";

const allowed = { topic: videoTopics.map((t) => t.value), audience: videoAudiences.map((a) => a.value) };

function View({ values, onChange }: { values: UrlValues; onChange: (next: UrlValues) => void }) {
  const topic = values.topic?.[0];
  const audience = values.audience?.[0];
  const results = videos.filter((v) => (!topic || v.topic === topic) && (!audience || v.audience === audience));
  const featured = results[0] ?? videos[0];
  const dialog = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState<Video>();
  const play = (video: Video) => {
    setPlaying(video);
    dialog.current?.showModal();
  };

  const group = (key: "topic" | "audience", label: string, options: readonly { value: string; label: string }[]) => (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold">{label}</legend>
      <div className="flex flex-wrap gap-2">
        <Chip pressed={!values[key]?.length} onClick={() => onChange({ ...values, [key]: [] })}>
          All
        </Chip>
        {options.map((option) => (
          <Chip key={option.value} pressed={values[key]?.[0] === option.value} onClick={() => onChange({ ...values, [key]: [option.value] })}>
            {option.label}
          </Chip>
        ))}
      </div>
    </fieldset>
  );

  return (
    <>
      <Section code="S02" name="Featured video" pad={false}>
        <h2 className="sr-only">Featured video</h2>
        <button type="button" aria-haspopup="dialog" onClick={() => play(featured)} className="group mb-12 block w-full max-w-3xl text-left">
          <VideoCardBody video={featured} />
        </button>
      </Section>

      <Section code="S03" name="Filters and grid" tone="panel">
        <h2 className="sr-only">All videos</h2>
        <div className="mb-6 flex flex-col gap-5 lg:flex-row lg:gap-10">
          {group("topic", "Topic", videoTopics)}
          {group("audience", "Audience", videoAudiences)}
        </div>
        <p aria-live="polite" className="mb-4 text-sm font-medium">
          {results.length} {results.length === 1 ? "video" : "videos"}
          {(topic || audience) && (
            <button type="button" onClick={() => onChange({})} className="ml-4 underline underline-offset-4">
              Clear filters
            </button>
          )}
        </p>
        {results.length ? (
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {results.map((video) => (
              <li key={video.id}>
                <button type="button" aria-haspopup="dialog" onClick={() => play(video)} className="group block h-full w-full bg-white p-4 text-left">
                  <VideoCardBody video={video} />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="bg-white p-8 text-center">
            <p className="h3">No videos match these filters.</p>
            <button type="button" onClick={() => onChange({})} className={`${buttonClass("primary")} mt-6`}>
              Clear filters
            </button>
          </div>
        )}
      </Section>

      <dialog
        ref={dialog}
        aria-label="Video player"
        onClose={() => setPlaying(undefined)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
        className="m-auto w-[min(960px,calc(100%-32px))] bg-white p-4"
      >
        <div className="mb-3 flex items-center justify-between gap-4">
          <p className="font-medium">{playing?.title}</p>
          <button type="button" aria-label="Close video" onClick={() => dialog.current?.close()} className="flex size-11 items-center justify-center">
            <X aria-hidden className="size-5" />
          </button>
        </div>
        <ImagePlaceholder label="Image: video player placeholder" className="aspect-video" />
        <p className="mt-3 flex flex-wrap items-center gap-2 text-sm text-muted">
          {playing?.length} <IllustrativeTag /> Prototype: no video attached.
        </p>
      </dialog>
    </>
  );
}

function FromUrl() {
  const [values, setValues] = useUrlState(allowed);
  return <View values={values} onChange={setValues} />;
}

export function Videos() {
  return (
    <Suspense fallback={<View values={{}} onChange={() => {}} />}>
      <FromUrl />
    </Suspense>
  );
}

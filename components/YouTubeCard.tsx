"use client";
import { useState } from "react";
import { Placeholder } from "@/components/Placeholder";
import { youtubeId, type Video } from "@/lib/videos";

export function YouTubeCard({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false);
  const id = youtubeId(video.url);

  if (!id) {
    return (
      <div className="aspect-video overflow-hidden rounded-sm bg-gradient-to-br from-navy to-ink p-4 text-white">
        <div className="flex h-full flex-col justify-between"><Placeholder>Video pending</Placeholder><p className="font-semibold">{video.title}</p></div>
      </div>
    );
  }

  return (
    <figure>
      <div className="relative aspect-video overflow-hidden rounded-sm bg-ink">
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&cc_load_policy=1`}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 h-full w-full focus-ring" aria-label={`Play video: ${video.title}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover opacity-85 transition group-hover:opacity-100" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gov/90 text-white shadow-lg transition group-hover:bg-brass group-hover:text-ink">
                <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
              </span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 font-semibold">{video.title}</figcaption>
    </figure>
  );
}

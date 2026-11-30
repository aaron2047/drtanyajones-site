// Home page "Watch" videos. Paste a YouTube link (watch, youtu.be or shorts) into `url`.
// Cards with an empty url show "Video pending" until a link is added.
export type Video = { title: string; url: string };

export const watchVideos: Video[] = [
  { title: "Speaker reel", url: "" },
  { title: "Forum highlights", url: "" },
  { title: "Training performance", url: "" },
];

export function youtubeId(url: string): string | null {
  const m = url.match(/(?:youtu\.be\/|v=|\/embed\/|\/shorts\/|\/live\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}

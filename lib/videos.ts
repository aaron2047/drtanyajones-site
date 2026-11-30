// Home page "Watch" videos. Paste a YouTube link (watch, youtu.be or shorts) into `url`.
// Cards with an empty url show "Video pending" until a link is added.
export type Video = { title: string; url: string };

export const watchVideos: Video[] = [
  { title: "Interactive Based Performance Theater", url: "https://youtu.be/_9wHJK_tUUg" },
  { title: "My American Dream: A Human Trafficking Story", url: "https://youtu.be/XZrBqWPkZJw" },
  { title: "The Importance of Consent", url: "https://youtu.be/bA4c5STCrjo" },
];

export function youtubeId(url: string): string | null {
  const m = url.match(/(?:youtu\.be\/|v=|\/embed\/|\/shorts\/|\/live\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}

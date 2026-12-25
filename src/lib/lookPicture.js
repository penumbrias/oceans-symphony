// The picture behind a widget (its look's bgImage, bgImages, bgRotate and
// bgTime): one picture, or several that take turns, turned if asked. CSS
// can't turn a background, so a turned picture is drawn once on a canvas.

import { useEffect, useState } from "react";
import { useResolvedAvatarUrl } from "@/hooks/useResolvedAvatarUrl";
import { picturesOf } from "@/lib/elementLook";

export async function turnPicture(src, deg) {
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.src = src;
  await img.decode();
  const k = Math.min(1, 2048 / Math.max(img.naturalWidth, img.naturalHeight, 1));
  const w = Math.max(1, Math.round(img.naturalWidth * k)), h = Math.max(1, Math.round(img.naturalHeight * k));
  const side = deg % 180 !== 0;
  const c = document.createElement("canvas");
  c.width = side ? h : w; c.height = side ? w : h;
  const g = c.getContext("2d");
  g.translate(c.width / 2, c.height / 2);
  g.rotate((deg * Math.PI) / 180);
  g.drawImage(img, -w / 2, -h / 2, w, h);
  const blob = await new Promise((ok) => c.toBlob(ok, "image/png"));
  return blob ? URL.createObjectURL(blob) : src;
}

const calm = () => { try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch { return false; } };

/** The address to show right now, ready for CSS. "" while there is none. */
export function useLookPicture(look) {
  const pics = picturesOf(look);
  const n = pics.length, secs = Number(look?.bgTime) || 8, deg = Number(look?.bgRotate) || 0;
  const [i, setI] = useState(0);
  useEffect(() => {
    if (n < 2 || calm()) return undefined;
    const id = setInterval(() => setI((x) => x + 1), secs * 1000);
    return () => clearInterval(id);
  }, [n, secs]);
  const src = useResolvedAvatarUrl(n ? pics[i % n] : "");
  const [turned, setTurned] = useState(null);
  useEffect(() => {
    if (!src || !deg) { setTurned(null); return undefined; }
    let live = true, made = null;
    turnPicture(src, deg).then((u) => { made = u !== src ? u : null; if (live) setTurned(u); else if (made) URL.revokeObjectURL(made); })
      .catch(() => { if (live) setTurned(null); }); // can't be turned: shown as it is
    return () => { live = false; if (made) URL.revokeObjectURL(made); };
  }, [src, deg]);
  return (deg && turned) || src || "";
}

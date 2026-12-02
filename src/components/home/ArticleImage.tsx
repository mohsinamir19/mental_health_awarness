"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";

/** Renders a featured image and swaps to the supplied art if the file is missing or fails to load. */
export function ArticleImage({ src, alt, sizes, fallback }: { src: string; alt: string; sizes: string; fallback: ReactNode }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <>{fallback}</>;
  return <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" onError={() => setFailed(true)} />;
}

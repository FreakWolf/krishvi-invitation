import Image from "next/image";
import { images } from "../config/images";

export type PhotoKey = keyof typeof images;

/** Fills its (relatively positioned, fixed-aspect) parent, so there is no layout shift. Blur placeholder included. */
export default function Photo({ name, sizes, priority, className = "", style }: { name: PhotoKey; sizes: string; priority?: boolean; className?: string; style?: React.CSSProperties }) {
  const p = images[name];
  return <Image src={p.src} alt={p.alt} fill sizes={sizes} priority={priority} placeholder="blur" blurDataURL={p.blur} className={`object-cover ${className}`} style={style} />;
}

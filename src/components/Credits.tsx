import { images } from "../config/images";

/** Photo credits required by the Creative Commons licences. */
export default function Credits() {
  const list = Object.values(images);
  return (
    <details className="mx-auto mt-12 max-w-xl text-center text-xs text-[#ead9b8]/70">
      <summary className="cursor-pointer select-none py-2 hover:text-[#ead9b8]">चित्र आभार · Photo credits</summary>
      <ul className="mt-2 space-y-1 text-left">
        {list.map((p) => (
          <li key={p.src}>
            <a href={p.credit.page} target="_blank" rel="noopener noreferrer" className="underline decoration-gold/50 underline-offset-2">{p.credit.title.replace(/\.\w+$/, "")}</a>
            {" · "}{p.credit.author}{" · "}
            {p.credit.licenseUrl ? <a href={p.credit.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-gold/50 underline-offset-2">{p.credit.license}</a> : p.credit.license}
            {" · Wikimedia Commons"}
          </li>
        ))}
      </ul>
    </details>
  );
}

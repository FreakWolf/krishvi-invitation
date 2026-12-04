// Dev helper: node scripts/commons-search.cjs "query" ...  -> lists Wikimedia Commons candidates with licence info
const qs = process.argv.slice(2);
(async () => {
  for (const q of qs) {
    const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent("filetype:bitmap " + q)}&gsrnamespace=6&gsrlimit=25&prop=imageinfo&iiprop=url|size|extmetadata&iiurlwidth=400&format=json`;
    const r = await (await fetch(url, { headers: { "User-Agent": "krishvi-invitation/1.0 (personal project)" } })).json();
    const pages = Object.values(r.query?.pages ?? {});
    console.log(`\n=== ${q}`);
    for (const p of pages) {
      const i = p.imageinfo?.[0]; if (!i) continue;
      const m = i.extmetadata || {};
      const lic = m.LicenseShortName?.value || "?";
      if (i.width < 1400) continue;
      console.log(`${p.title} | ${i.width}x${i.height} | ${lic} | ${(m.Artist?.value || "").replace(/<[^>]+>/g, "").slice(0, 40)}`);
    }
  }
})();

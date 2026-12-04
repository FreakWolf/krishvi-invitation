// Local smoke test (not part of the site): node scripts/e2e-test.cjs  (needs: npm i --no-save puppeteer-core, and `npm start` on :3111)
const puppeteer = require("puppeteer-core");
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const browser = await puppeteer.launch({ executablePath: EDGE, headless: "new", args: ["--autoplay-policy=document-user-activation-required"] });
  const results = [];
  const ok = (name, cond, extra = "") => { results.push(`${cond ? "PASS" : "FAIL"}  ${name} ${extra}`); };

  for (const [label, vp] of [["mobile", { width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }], ["desktop", { width: 1366, height: 768 }]]) {
    const page = await browser.newPage();
    await page.setViewport(vp);
    const errors = [];
    page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
    page.on("pageerror", (e) => errors.push(String(e)));
    await page.evaluateOnNewDocument(() => {
      window.__audios = [];
      const Orig = window.Audio;
      window.Audio = function (src) { const a = new Orig(src); window.__audios.push(a); return a; };
      window.__plays = [];
      const p = HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.play = function () { window.__plays.push(this.src.split("/").pop()); return p.apply(this, arguments); };
    });
    await page.goto("http://localhost:3111/", { waitUntil: "networkidle0" });

    ok(`[${label}] no audio before click`, (await page.evaluate(() => window.__plays.length)) === 0);
    await sleep(3800);
    await page.screenshot({ path: `shot-${label}-welcome.png` });
    await page.evaluate(() => [...document.querySelectorAll("button")].find((b) => b.textContent.includes("आमंत्रण खोलें")).click());
    await sleep(1500);
    let plays = await page.evaluate(() => window.__plays);
    ok(`[${label}] bell played once`, plays.filter((s) => s === "temple-bell.mp3").length === 1, JSON.stringify(plays));
    await sleep(3500);
    const st = await page.evaluate(() => window.__audios.map((a) => ({ src: a.src.split("/").pop(), paused: a.paused, t: a.currentTime, loop: a.loop, err: !!a.error })));
    const flute = st.find((a) => a.src === "krishvi-flute.mp3");
    ok(`[${label}] one flute element, playing, loop`, st.filter((a) => a.src === "krishvi-flute.mp3").length === 1 && flute && !flute.paused && flute.loop, JSON.stringify(st));

    // scroll through the page; music must keep going
    const t1 = flute.t;
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } });
    const f2 = await page.evaluate(() => window.__audios.find((a) => a.src.includes("flute")).currentTime);
    ok(`[${label}] music continues while scrolling`, f2 > t1, `${t1.toFixed(1)} -> ${f2.toFixed(1)}`);
    plays = await page.evaluate(() => window.__plays);
    ok(`[${label}] bell not replayed on scroll`, plays.filter((s) => s === "temple-bell.mp3").length === 1);

    const sw = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    ok(`[${label}] no horizontal scroll`, sw <= 0, `overflow=${sw}`);

    // controls
    const label_ = async (sel) => page.$eval(sel, (e) => e.getAttribute("aria-label"));
    await page.click('button[aria-label="संगीत रोकें"]');
    await sleep(900);
    ok(`[${label}] pause works`, await page.evaluate(() => window.__audios.find((a) => a.src.includes("flute")).paused));
    ok(`[${label}] button shows play`, (await label_('[role="group"] button')) === "संगीत चलाएं");
    await page.click('button[aria-label="संगीत चलाएं"]');
    await sleep(900);
    ok(`[${label}] resume works`, await page.evaluate(() => !window.__audios.find((a) => a.src.includes("flute")).paused));
    await page.click('button[aria-label="म्यूट करें"]');
    ok(`[${label}] mute works`, await page.evaluate(() => window.__audios.find((a) => a.src.includes("flute")).muted));
    await page.click('button[aria-label="आवाज़ चालू करें"]');
    ok(`[${label}] unmute works`, await page.evaluate(() => !window.__audios.find((a) => a.src.includes("flute")).muted));

    // links
    const maps = await page.$$eval("a", (as) => as.filter((a) => a.href.includes("maps.app.goo.gl")).map((a) => [a.href, a.target, a.rel]));
    ok(`[${label}] maps link`, maps[0] && maps[0][0] === "https://maps.app.goo.gl/4N1iQYqsrtUiNJoo6" && maps[0][1] === "_blank", JSON.stringify(maps));
    const wa = await page.$$eval("a", (as) => as.filter((a) => a.textContent.includes("WhatsApp पर शेयर")).map((a) => a.href));
    ok(`[${label}] whatsapp share`, wa[0]?.startsWith("https://wa.me/?text=") && decodeURIComponent(wa[0]).includes("https://krishvi-invitation.vercel.app/") && decodeURIComponent(wa[0]).includes("प्रातः 09:00 बजे से"), decodeURIComponent(wa[0] || "").slice(0, 120));

    // calendar
    const ics = await page.evaluate(async () => {
      let txt = "";
      const orig = URL.createObjectURL;
      URL.createObjectURL = (b) => { b.text().then((t) => (window.__ics = t)); return orig.call(URL, b); };
      HTMLAnchorElement.prototype.click = function () {};
      [...document.querySelectorAll("button")].find((b) => b.textContent.includes("कैलेंडर")).click();
      await new Promise((r) => setTimeout(r, 300));
      return window.__ics;
    });
    ok(`[${label}] ics valid`, ics && ics.startsWith("BEGIN:VCALENDAR") && ics.includes("DTSTART:20261207T033000Z") && ics.includes("DTEND:20261207T093000Z") && ics.trim().endsWith("END:VCALENDAR") && ics.split("\r\n").every((l) => new TextEncoder().encode(l).length <= 75), (ics || "").split("\r\n").slice(5, 9).join(" | "));

    await page.evaluate(() => window.scrollTo(0, 0));
    await sleep(200);
    await page.evaluate(() => document.getElementById("invitation").scrollIntoView());
    await sleep(1600);
    await page.screenshot({ path: `shot-${label}-invitation.png` });
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 300) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 150)); } window.scrollTo(0, 0); });
    await sleep(800);
    await page.screenshot({ path: `shot-${label}-full.png`, fullPage: true });
    ok(`[${label}] no console errors`, errors.length === 0, errors.join(" || ").slice(0, 300));
    await page.close();
  }
  console.log(results.join("\n"));
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });

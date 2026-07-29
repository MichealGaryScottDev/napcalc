# Orynth Product Submit — recorded flow

URL: https://www.orynth.dev/projects/submit
Account: devorynth@gmail.com (Google)

## Steps (1–13)

1. Click **Product** card (Apps, tools, SaaS…)
2. **Product name** → `#name` (max 40) → **Next**
3. **One line pitch** → `#tagline` (max 60) → **Next**
4. **Where can people try it** → `#websiteUrl` → **Next**
5. **What makes it special** → TipTap → **Next**
6. **Logo** → upload SVG/PNG → **Next**
7. **Screenshots** → multi upload → **Next**
8. **Categories** → exactly 3 `#cat-*` → **Next**
9. → **Next** (no Autodev fill)
10. → **Next** (no Autodev fill)
11. **First comment** → TipTap ("Why did you build this?") → **Next**
12. → **Next**
13. **Submit** — terminal asks `Ready to submit?` then clicks Submit

Automation: `src/orynth-submit.ts` (Playwright). Logo SVG → PNG via
`setInputFiles`. Enter on the prompt submits; anything else aborts.

## This ship

```json
{
  "productName": "NapCalc",
  "oneLinePitch": "Wake refreshed, not groggy",
  "websiteUrl": "https://napcalc-2.vercel.app",
  "whatMakesItSpecial": "NapCalc uses 90-minute sleep cycle science to prevent sleep inertia—that groggy feeling from waking mid-cycle. Unlike simple timers, it calculates optimal nap windows based on when you want to wake up or when you're going to bed. The caffeine-nap mode is especially clever: it helps you time a quick coffee before a 20-minute power nap so the caffeine kicks in right as you wake, maximizing alertness for shift workers and students pulling long study sessions.",
  "logoAbsolutePath": "C:\\Users\\noahw\\Downloads\\CodingProjects\\OrynthAutoDev\\projects\\napcalc\\listing\\logo.svg",
  "screenshotAbsolutePaths": [
    "C:\\Users\\noahw\\Downloads\\CodingProjects\\OrynthAutoDev\\projects\\napcalc\\listing\\screenshots\\01-home.png"
  ],
  "categories": [
    "Health Tech",
    "Productivity",
    "Web Development"
  ],
  "categoryIds": [
    "cat-healthtech",
    "cat-productivity",
    "cat-web-dev"
  ],
  "firstComment": "Hey Product Hunt! I built NapCalc after becoming a parent and discovering that not all naps are created equal. Waking up after 30 minutes felt worse than not sleeping at all, but 20 or 90 minutes left me refreshed. The sleep cycle math is simple, but I was tired of doing it in my head at 2am. I added the caffeine-nap timer after learning this trick from shift-working friends—it's a game-changer for afternoon slumps. Would love feedback on what other features would help you nap smarter. What's your biggest struggle with daytime sleep?"
}
```

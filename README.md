# HF Architects — Next.js site

```
src/
  app/            routes (App Router): /, /about, /services, /services/[slug],
                  /projects, /projects/[slug], /contact, 404
  components/
    layout/       Header, Footer, Preloader, PageBanner, BackToTop
    sections/     page sections (HeroSlider, ProcessList, ProjectSlider, …)
    ui/           Img (next/image wrapper), Button
    effects/      PageEffects (Lenis smooth scroll + GSAP scroll reveals)
  data/           all copy & lists (services, projects, team, site info)
  styles/         main.css (theme), responsive.css (breakpoint overrides), vendor/
public/           images/ and fonts/
legacy-static/    the original HTML/CSS/JS site, kept for reference
scripts/          image-sizes.mjs  (npm run images after adding images)
```

`npm run dev` · `npm run build` · `npm start`

# Laundry Base website

The public website for Laundry Base CorpsConnect: the NYSC camp laundry service, the Laundry Base Academy, and the company behind them.

Built with React 18 and Vite. Pages are routed with React Router; scroll scenes use GSAP ScrollTrigger; fonts (Bricolage Grotesque and Geist Sans) are bundled with the site.

## Pages

| Route | Content |
|---|---|
| `/` | Home: clothesline hero with poppable bubbles, the three services, package summary, how it works, partners, about teaser |
| `/about` | About, mission and vision, core values, history, founder, team, Creation Analyst Team (CAT), camp officials |
| `/camp` | The camp laundry service as a scroll story, pickup and tracking, the ₦6,500 package and three-week planner, FAQs |
| `/academy` | Laundry Base Academy: journey, how it works in camp, the seven departments, enterprise pathway, register interest |
| `/contact` | Contact details, message form, partnership enquiry form |

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## Build

```bash
npm run build
```

The production site is written to `dist/`. Preview it with `npm run preview`.

## Deploy on Vercel

Import this repository in Vercel. It detects Vite automatically (build command `npm run build`, output directory `dist`). `vercel.json` sends every route to `index.html`, so links such as `/academy` work when opened directly or refreshed.

## Project layout

```
src/
  App.jsx               routes, page titles, scroll handling between pages
  components/           Header, Footer, shared SVG drawings, HeroBubbles, Planner, TrackOrder, Forms
  pages/                Home, About, Camp, Academy, Contact
  lib/
    animations.js       GSAP scenes for each page (reverted when you leave the page)
    bubbles.js          the hero soap-bubble engine
    burst.js            small bubble pop used by the planner
  styles/site.css       design tokens (navy and white) and all styles
```

## Still to fill in

- Photos still to come: Olujimi Fadugba (founder section, Laundry Base team and CAT), Christopher Ola, Favor, Ademola Akinrinade and Martins Nyamah. Add each file to `public/team/` and set its `photo` in `src/data/people.js`; the founder portrait is in `src/pages/About.jsx`.
- Office hours (Contact page)
- The forms do not send anything yet; connect them to an email or form service once the domain and mailbox exist
- `info@laundrybase.com` only receives mail once the domain and mailbox are set up

### Concept 1: The Deployment Ledger

**Core idea:** Replace the seven full-screen billboards with a hairline-ruled engineering index where every deployment is scannable in one viewport. Clicking a row expands an inline dossier with build scope, outcome, and a framed photo—making architecture, not oversized numbers, the focus.

**Desktop layout:**
1. **Header band:** Wide grotesque headline on the left, NDA note on the right, closed by a hairline rule.
2. **Sticky filter bar:** Category tabs on the left and a live count on the right, sitting above compact column headers (Sector, Deployment, Scale, Focus).
3. **Seven-row ledger:** `#0c0e11` rows displaying tabular scale figures at restrained weight (e.g., 12,000+ cameras / 400+ locations). Expanding a row opens a `#14171c` dossier split 60/40: build rows and the outcome (accented by a thin `#ef5d57` left bar) on the left; a square-cropped photo with its "Illustrative image" caption cleanly underneath on the right, with no gradient fade. Logistics opens by default.
4. **Footer CTA band:** Hairline divider into the site-survey prompt.

**Phone adaptation:** Column headers drop; each collapsed row stacks sector, title, and scale cleanly. Tapping expands specs above a compact 16:9 image. Filter tabs wrap onto two square-cornered rows, eliminating the current horizontal clipping.

**Filters:** Non-matching rows collapse out in place, the count updates, and the first matching deployment opens automatically.

**Interaction/motion moment:** A restrained GSAP height expansion on toggle—the red left rule draws downward as the selected dossier opens and the previous one folds shut on Lenis scroll.

**Why it suits this audience:** Plant and IT heads work from BOQs and asset registers daily; they can compare all seven deployments in five seconds and open only what matches their facility.

---

### Concept 2: Tiered Proof Grid

**Core idea:** Match layout weight to actual content depth instead of forcing all seven studies into identical full-screen templates. Give the four richest deployments varied editorial modules and group the three concise ones into a tight archive strip.

**Desktop layout:**
1. **Header and filters:** Headline and NDA note above a full-width hairline filter bar.
2. **Flagship feature (Logistics):** A `#14171c` two-column block—title, compact red-and-white metric bar (12,000+ cameras | 400+ locations), scope rows, and outcome on the left; a hard-edged photo on the right.
3. **Mid-tier showcase (Chemicals, Bearings, Textiles):** Three hairline-separated horizontal modules that vary image side and column ratio (capping photos at 35–40% width) so consecutive entries break visual monotony.
4. **Compact archive (Oil & gas, Automotive, BPO):** A three-column `#14171c` strip with small top thumbnails, modest scale pairs (180 cameras / 2 critical sites, 2,000+ cameras / 22 locations, 50,000+ daily footfalls), and concise scope without empty padding.
5. **Footer CTA band.**

**Phone adaptation:** Modules stack into one column with crisp hairline dividers; the archive becomes three compact vertical cards, and filter tabs wrap cleanly.

**Filters:** Selecting a category converts matching entries into a uniform two-column grid, temporarily dropping the flagship/archive hierarchy so filtered sets stay balanced.

**Interaction/motion moment:** GSAP Flip smoothly repositions matching cards into their new grid slots on filter clicks without flashing or blanking the page.

**Why it suits this audience:** Busy decision-makers immediately see deep engineering proof (failover NVRs, ring networks, shift-change turnstiles) while confirming cross-sector breadth in Oil & gas, Automotive, and BPO without slogging through padded slides.

---

### Concept 3: Split Control Room

**Core idea:** Borrow the layout of a Central Monitoring Station by pairing a sticky seven-deployment index rail on the left with a clean dossier stage on the right. Visitors keep the whole portfolio visible while inspecting one project without scroll-jacking.

**Desktop layout:**
1. **Compact header strip:** Headline left, NDA note and inline filters right, keeping the workspace visible above the fold.
2. **Sticky split workspace (35% / 65%):** The `#0c0e11` left rail lists all seven deployments in hairline cells (sector, title, primary metric), marked by a `#ef5d57` active edge. The `#14171c` right stage shows the selected study: title, compact metric strip, framed 16:9 photo with caption underneath, and a two-column block separating "What we built" from "Result."
3. **Footer CTA band** below the split.

**Phone adaptation:** The rail converts into a pinned selector ("1 / 7 — Logistics & warehousing") with previous/next controls directly above the active dossier, beneath wrapping filter tabs.

**Filters:** Non-matching rows leave the rail and the stage snaps immediately to the first matching study.

**Interaction/motion moment:** Selecting a row glides the red active indicator along the rail hairline while the dossier stage cross-fades with a subtle upward settle.

**Why it suits this audience:** Security and IT heads already operate multi-feed monitoring consoles; a fixed index beside an active detail pane feels operational rather than theatrical.

---

### Recommendation: Concept 1 — The Deployment Ledger

Choose **The Deployment Ledger**. It solves every problem at once: it eliminates heavy full-screen stacking, breaks sameness, enables instant side-by-side comparison of scale and scope, and reduces AI-generated illustrative photos from 62% billboards to supporting context. It also handles uneven content depth naturally—Oil & gas, Automotive, and BPO feel complete inside a compact dossier—and stays composed even when a filter returns a single deployment (Track & trace). On phones, expandable rows feel lighter than a split-pane selector while fixing the clipped filter bar. It reads like a disciplined industrial integrator that has kept critical systems running since 2003.

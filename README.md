# Global south AI Observatory

A responsive, multi-section research dashboard about the geopolitics of AI and the Global South.

## Run locally
1. Extract the ZIP file.
2. Open the `southern_ai_intelligence` folder.
3. Double-click `index.html` to open it in Chrome or Edge.
4. Internet access is required for the external map tiles, Leaflet, and Chart.js libraries.

No build tools or programming environment are required for this first prototype.

## Important data note
This is a functional front-end prototype, not a live intelligence product. The dashboard chart values are illustrative placeholders. Country markers are editorial research entry points. They are not verified live indicators, forecasts, risk scores, or real-time trade/security data. Replace placeholders with dated, documented observations before publication or policy use.

## Publish free with GitHub Pages
1. Create/sign in to a GitHub account at https://github.com/.
2. Create a new public repository, e.g. `southern-ai-intelligence`.
3. Upload `index.html` to the repository root.
4. Open repository Settings → Pages.
5. Under Build and deployment, select Deploy from a branch.
6. Choose `main` and `/ (root)`, then Save.
7. Wait for deployment. GitHub will show the public website URL in Settings → Pages.

## Publish with Netlify
1. Visit https://www.netlify.com/ and create an account.
2. Drag the extracted project folder into Netlify's manual deploy area, or connect the GitHub repository.
3. Netlify will publish the site and provide a public URL.
4. You can connect a custom domain later.

## Recommended next development phase
- Move from the single-file prototype to a React/Next.js application.
- Create a backend API and a relational database (PostgreSQL).
- Integrate official APIs and downloadable datasets with source metadata.
- Add a country profile database, user accounts, saved comparisons and report publishing.
- Add data provenance: source URL, indicator, unit, geography, observation period, retrieval date, licence and methodology.
- Add editorial review and human verification before publishing automated analysis.
- Add monitoring for broken sources and stale datasets.

## Suggested public data sources
World Bank: https://data.worldbank.org/
UNCTADstat: https://unctadstat.unctad.org/
WTO Statistics: https://stats.wto.org/
ITU Statistics: https://www.itu.int/itu-d/sites/statistics/
UNESCO AI Observatory: https://www.unesco.org/ethics-ai/en
OECD AI Policy Observatory: https://oecd.ai/
SIPRI databases: https://www.sipri.org/databases
Stanford AI Index: https://hai.stanford.edu/ai-index
IMF Data: https://www.imf.org/en/Data
WIPO IP Statistics: https://www.wipo.int/ipstats/en/
UN Comtrade: https://comtradeplus.un.org/
ILO: https://www.ilo.org/
IEA Data: https://www.iea.org/data-and-statistics
GDELT: https://www.gdeltproject.org/
OEC: https://oec.world/

## Licensing
Check the licence and terms of each external dataset before reusing or redistributing it. OpenStreetMap tiles are subject to the tile usage policy and attribution requirements.

# lamotional.com

Static site for LAMotional LLC: home, products (one tab per category) and privacy policy. Plain HTML, CSS and a small menu/tabs script. No cookies, analytics or third-party requests; fonts are self-hosted.

```
index.html             home page
products/index.html    products, tabs: #wiper-blades #sensors-relays #filters #spark-glow-plugs #horns-more #appliance-parts
privacy/index.html     privacy policy -> https://lamotional.com/privacy/
assets/site.css        shared styles (brand orange + Broncos navy #002244, header, Products menu, footer)
assets/site.js         Products menu and category tabs
assets/img/            banner, round logo, category pictures (cropped from the banner)
assets/fonts/          Figtree (SIL Open Font License, see OFL-Figtree.txt)
favicon-32.png, apple-touch-icon.png
CNAME                  custom domain for GitHub Pages
```

## Before publishing

- Store links live at the top of build.py: eBay https://www.ebay.com/usr/lamotional, Walmart https://www.walmart.com/seller/102801909. When the Temu store is live, set `TEMU` there and rebuild (`python3 build.py prod OUT`): Shop on Temu buttons appear and the Temu row switches to Open.
- eBay category buttons search within seller `lamotional` (`_ssn=lamotional`).
- Set the effective date at the top of privacy/index.html to the day it goes live.
- If hosting moves to Cloudflare Pages, update the hosting paragraph in the privacy policy.
- Figures on the home page (about 800 items, 4.69 Walmart rating) are as of December 2026.

## Publish on GitHub Pages

1. Create a public repository under the business GitHub account and push these files to the root of `main`.
2. Repository Settings > Pages: deploy from branch `main`, folder `/ (root)`.
3. Verify lamotional.com for the account first (Settings > Pages > Verified domains), then enter `lamotional.com` as the custom domain.
4. At Natro, add only these web records. Leave the MX records (email) as they are.

| Type  | Host | Value |
|-------|------|-------|
| A     | @    | 185.199.108.153 |
| A     | @    | 185.199.109.153 |
| A     | @    | 185.199.110.153 |
| A     | @    | 185.199.111.153 |
| AAAA  | @    | 2606:50c0:8000::153 (and 8001, 8002, 8003) |
| CNAME | www  | `<account>.github.io` |

5. When the certificate is issued, tick "Enforce HTTPS".
6. Check https://lamotional.com/privacy/ loads, then answer Temu form item #10.

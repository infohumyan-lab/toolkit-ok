# USToolkit Pro – Glassmorphism Next.js

A Next.js starter with 21 browser-side tools and a responsive glassmorphism interface.

## Included tools
1. Word Counter
2. Case Converter
3. Text Cleaner
4. Email Template Writer (editable local templates; no AI or API)
5. PDF Merger (merge selected PDFs)
6. PDF Splitter (extract selected page or page range)
7. Image Compressor
8. Image Resizer
9. Image Cropper (center square crop)
10. JPG/PNG to WebP
11. JSON Formatter
12. Base64 Converter (encode)
13. URL Encoder
14. HTML Formatter (basic indentation)
15. Meta Tag Generator
16. Robots.txt Generator
17. QR Code Generator
18. Age Calculator
19. Percentage Calculator
20. Date Difference Calculator
21. Password Generator

Also includes homepage search/filter, individual SEO metadata, About, Contact, Privacy, Terms, Blog topic placeholders, a planned Pro pricing page, sitemap and robots.txt.

## Local setup (Windows)
1. Install Node.js LTS.
2. Extract ZIP and open the folder in VS Code.
3. Open Terminal in VS Code and run:
   ```powershell
   npm.cmd install
   npm.cmd run dev
   ```
4. Visit http://localhost:3000

## Cloudflare deployment
This project uses OpenNext Cloudflare adapter. It deploys to a Cloudflare Worker with static assets (not legacy Pages static export).

For Cloudflare Workers Builds, use `npm run cf:build` as the build command and
`npx wrangler deploy` as the deploy command. Keep `npm run build` as the Next.js
build command; the OpenNext adapter runs it internally before creating the
`.open-next` Worker output.

```bash
npm install
npx wrangler login
npm run preview
npm run deploy
```
Connect a GitHub repository to Cloudflare Workers or use Wrangler. Add the custom domain only after preview testing and follow Cloudflare's DNS instructions.

## Important launch checklist
- Do not overwrite or delete your existing live website until the new version is tested on a preview URL.
- Update `hello@ustoolkit.com` in Contact, Privacy and Terms to an address you monitor.
- Privacy and Terms are starter templates, not legal advice. Customize them to describe actual data collection, cookies, analytics, advertising, retention and jurisdiction.
- Blog page currently lists article ideas only. Write original full articles before launch and before applying for AdSense.
- Pro pricing page is informational only: checkout, authentication, entitlements, cancellation and refunds are not implemented.\n- Ad areas are placeholders. Add actual AdSense code and publisher/ad-unit IDs only after approval; no ad earnings or approval are guaranteed.
- PDF Split extracts the page or range entered by the user.
- Image tools show a processed preview before download. The cropper supports common aspect ratios and transparent rounded corners; compression and resizing export JPEG, so transparent backgrounds are not preserved.
- Base64 and URL tools support both encoding and decoding.
- Email Template Writer creates drafts locally from built-in templates; it does not call an AI service. AI Humanizer/Grammar/Paraphraser require a secured server-side AI provider and are not included as fake/demo tools.
- Test all tools with real files and different browsers/devices before public launch.

## Audit patch notes (2027-01-01)
- Corrected escaped whitespace/newline/word-boundary patterns in the shared tool workspace.
- Added Base64 and URL decoding behavior for the existing Decode checkbox.
- Made robots.txt sitemap origin use the entered website domain instead of a hard-coded sample.
- Added clearer validation for percentage, date, PDF file-count, and image dimension inputs.
- Note: Image Cropper still performs a centered square crop; it does not yet provide a draggable crop selector. Image output and PDF processing require browser runtime testing.
- Verification: the production and OpenNext builds complete, and Wrangler deploy dry-run succeeds. End-to-end browser tests are still needed.

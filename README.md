# WAH LEONG Landing Page

A responsive React + Vite landing page for a general business advertising flow.
The page uses Tailwind CSS, a single local logo asset, frontend-only enquiry
handling, and a frontend-only loan calculator.

## Run

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Company Info

Update company display values in:

```text
src/config/company.ts
```

The logo file is stored at:

```text
public/company-logo.jpeg
```

Office photos are stored in `public` with neutral filenames and are used by the
office environment section.

## Privacy Rule

Only approved company information should be displayed. Do not add personal
details, private identifiers, financial details, or hidden data from source
files. The enquiry form is frontend-only and does not send data anywhere unless
a backend integration is explicitly added.

Customer feedback should use approved wording only. Do not add phone numbers,
email addresses, identity numbers, or other private identifiers.

The loan calculator is an estimate tool only. It should not be presented as a
quotation, approval, or offer unless a verified backend and business rules are
added later.

## Move To Another Computer

Copy this project folder, excluding `node_modules` if you want a smaller copy.
On the new computer, install Node.js, then run:

```bash
npm install
npm run build
```

For static hosting, upload the generated `dist` folder or connect the project
repository to a hosting platform such as Vercel, Netlify, Cloudflare Pages, or
GitHub Pages.

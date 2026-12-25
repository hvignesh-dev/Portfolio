# Portfolio

A developer portfolio built around one picture: three glass sheets, one for each
layer of a web app. As the skills scroll by, the matching sheet swings up to face
the visitor. From the front, the stack makes three Vs, which is also the logo.

## 🚀 Technologies

- **Next.js 15** and **React 19**, App Router
- **TypeScript**
- **Tailwind CSS 4**
- The 3D is plain HTML and CSS transforms, with no 3D or animation library

## 🏗️ Architecture

```
src/
├── app/                    # Pages, page transition (template.tsx), sitemap,
│                           # share image, icons and the contact form's API
├── assets/                 # Font and stack picture for the share image
├── components/
│   ├── hero/              # Headline and buttons
│   ├── stack/             # The glass stack and the drawings on its sheets
│   ├── layout/            # Header, footer, logo and theme button
│   └── sections/          # Skills, Projects, Experience, About, Contact
├── lib/
│   ├── site.ts            # Name, menu and social links
│   ├── data.ts            # Projects, skills, experience and about text
│   ├── layers.ts          # The three layers and their colours
│   ├── theme.ts           # Dark and light theme
│   ├── pages.ts           # Pages listed in the footer and the sitemap
│   ├── seo.ts             # Titles, share tags and structured data
│   └── contact.ts         # Contact form rules
├── styles/globals.css      # Colours, type, buttons, inputs and motion
└── types/
```

- **Content** lives in `site.ts` and `data.ts`. A section with an empty list is
  hidden, along with its menu link.
- **Colours** are the variables at the top of `globals.css`, one set for dark and
  one for light. Pink always means frontend, yellow backend and blue tools. If you
  change `--ground`, change it in `theme.ts`, the share image and `icon.svg` too.
- **Theme:** dark by default. The button in the header switches it, and the
  browser remembers the choice.

## ✍️ Adding your details

- **LinkedIn, email and name:** `src/lib/site.ts`. An empty value is hidden
  everywhere, so the site never shows a dead link.
- **Projects:** add to `projects` in `src/lib/data.ts`. Put pictures in `public/`
  and set `imageUrl`, for example `/projects/shop.jpg`.
- **Jobs:** add to `experience` in the same file:

```ts
{
  id: "company-name",
  company: "Company name",
  position: "Your role",
  startDate: "2024-01",
  // endDate: "2025-06", leave out for your current job
  description: ["One thing you did and what it changed."],
  technologies: ["React", "Node.js"],
}
```

## 🌍 Before you publish

Set these on your host, then deploy again. `.env.example` explains each one.

- `NEXT_PUBLIC_SITE_URL`: the site's public address. Search and share tags need
  it. On Vercel, the production domain is used if you leave it out.
- `RESEND_API_KEY` (optional): lets the contact form send messages itself.
  Without it, the form opens the visitor's own email app with the message filled
  in.

## 🛠️ Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Type checking
npm run type-check

# Lint code
npm run lint
```

## 📄 License

MIT
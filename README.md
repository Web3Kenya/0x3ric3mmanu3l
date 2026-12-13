# 0x3ric3mmanu3l — Engineering Portfolio

A responsive multi-page Next.js App Router portfolio for an AI Engineer, Software Developer and Web3 & Blockchain Engineer.

## Stack
- Next.js 15 + React 19 + TypeScript
- Custom CSS design system (no Tailwind dependency)
- Exo 2 headings and Nunito body typography (Google Fonts)
- Lucide icons
- Browser-injected EVM wallet demo using the EIP-1193 provider interface

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Before publishing
1. Update the social profile URLs in `components/footer.tsx` and `app/contact/page.tsx`.
2. Replace `hello@0x3ric3mmanu3l.dev` with your real contact email in `components/contact-form.tsx` and `app/contact/page.tsx`.
3. Update the project cards in `components/projects-list.tsx` and the homepage with real projects, repository URLs, demos and verifiable outcomes. The current entries are explicitly labelled as concepts/placeholders and should not be presented as completed client work.
4. Update the metadata URL in `app/layout.tsx` to your deployed domain.
5. For a production wallet experience, consider a maintained connector library, chain allow-list, account/chain event handling and explicit transaction UX. This demo only requests account access and reads the active chain; it does not sign or send transactions.

## Pages
Home, About, AI Engineering, Software Development, Blockchain, Security & Cryptography, Projects, Services, Contact.

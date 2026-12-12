# Nguyễn Thị Anh Thư — Portfolio

Personal portfolio of **Nguyễn Thị Anh Thư**, Marketing Executive & Growth Marketer based in Da Nang City.

Built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).

## Editing content

All personal content (profile, impact stats, journey, featured campaigns, press, education and certificates) lives in
[`src/data/profile.ts`](src/data/profile.ts). Components only render that data.

- Certificate files are in `public/certificates/`, with preview images in `public/certificates/previews/`.
- Photos live in `public/images/` (`hero-portrait.webp` for the hero, `avatar.webp` for the About card); company logos in `public/images/logos/`, campaign and press images in `public/images/campaigns/` and `public/images/press/`.
- The downloadable CV is `public/cv/Nguyen-Thi-Anh-Thu-CV.pdf`.
- Update `site` in `astro.config.mjs` if the production domain changes.

## Development

```sh
pnpm install
pnpm dev       # http://localhost:4321
pnpm build     # type-check + production build into dist/
```

## Credits

Design based on [porfolio.dev](https://github.com/midudev/porfolio.dev) by midudev,
licensed under [CC BY-NC 4.0](LICENSE.md).

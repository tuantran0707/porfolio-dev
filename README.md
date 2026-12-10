# Nguyễn Thị Anh Thư — Portfolio

Personal portfolio of **Nguyễn Thị Anh Thư**, Marketing Executive based in Ho Chi Minh City.

Built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).

## Editing content

All personal content (profile, skills, experience, projects, education and certificates) lives in
[`src/data/profile.ts`](src/data/profile.ts). Components only render that data.

- Certificate files are in `public/certificates/`, with preview images in `public/certificates/previews/`.
- To use a photo instead of the initials avatar, add the image to `public/` and set `avatar` in `profile.ts`.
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

# Tau Epsilon Kappa website

Built with [Astro](https://astro.build). Requires Node 22.23.4 or newer.

```sh
npm install
npm run dev      # preview at http://localhost:4321
npm run check    # type-check
npm run build    # build into dist/
```

- `src/pages/`: one file per page
- `src/layouts/`, `src/components/`: shared page shell, header and footer
- `src/data/members.json`, `src/data/alumni.json`: the rosters
- `src/assets/people/`: headshots

To add a member, put their photo in `src/assets/people/` and add an entry to
`src/data/members.json`. For a new pledge class, also add it to the lists in
`src/content.config.ts` and `src/pages/members.astro`.

To change the E-Board, edit the `board` list in `src/pages/members.astro`.

# TamCon 3D Icons

[Icon library](https://hancontam.qd.je/) · [Showcase](https://hancontam.qd.je/showcase/) · [Documentation](https://hancontam.qd.je/docs/en/) · [npm](https://www.npmjs.com/package/tamcon-3d-icons)

60 icons in two styles, **Clay** and **Soft Pastel**. All 120 variants are transparent 384 × 384 WebP images with consistent visual sizing.

## Install

```sh
npm install tamcon-3d-icons
```

For a small React interface, import only the icons you use:

```jsx
import { Icon } from 'tamcon-3d-icons/react/lite';
import bottle from 'tamcon-3d-icons/icons/clay/water-bottle';

<Icon src={bottle} size={48} alt="" />
```

The name-based React component and `iconUrl()` remain available for dynamic lookups. They load the full collection. To use an image file instead of a data URL, import it from `tamcon-3d-icons/assets/<style>/<name>.webp` with a compatible bundler, or download it from the [icon library](https://hancontam.qd.je/#library).

## Run the site locally

Run `python -m http.server 4173` from the repository root. Open `http://localhost:4173` to browse the library or `http://localhost:4173/showcase/` to see the icons in use. No build step is required.

- `icons/`: original Clay PNGs.
- `assets/clay-transparent/`: transparent 1600 × 1600 Clay PNGs.
- `assets/clay/` and `assets/soft-pastel/`: transparent WebPs used on the site and in the npm package.

After adding an icon, run `node scripts/manifest.mjs` to regenerate the catalog and `node scripts/manifest.mjs --check` to verify it.

## License

Code: [MIT](licenses/MIT.txt). Icon artwork: [CC BY 4.0](licenses/CC-BY-4.0.txt).

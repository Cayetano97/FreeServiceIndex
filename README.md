# Free Service Index

![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![Preact](https://img.shields.io/badge/preact-%236732F6.svg?style=for-the-badge&logo=preact&logoColor=white)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)

**Free Service Index** is a directory gathering the best free services, tools, and applications to enjoy the internet.


## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) `22.13.x`, `24.x`, or `26+`
- npm `11.19.1` or compatible

Current toolchain: Vite `8.3.1`, Preact `10.29.8`, TypeScript `6.0.3`, and Vitest `5.0.1`.

### Available Scripts

| Command              | Description                              |
| :------------------- | :--------------------------------------- |
| `npm run dev`        | Start the local development server       |
| `npm run dev:host`   | Start Vite with network access           |
| `npm run lint`       | Run ESLint                              |
| `npm test`           | Run the unit tests once                 |
| `npm run test:watch` | Run tests in watch mode                 |
| `npm run build`      | Type-check and build for production      |
| `npm run preview`    | Preview the production build locally     |
| `npm run check`      | Run lint, tests, and the production build |

## Service Icons

Icons are committed to the repository and served locally — no requests are made to third-party hosts at runtime.

### Specifications

| Property        | Specification                                             |
| :-------------- | :-------------------------------------------------------- |
| Format          | WebP (`*.webp`)                                           |
| Canvas          | Square; 64 × 64 px recommended                            |
| Content         | Fit inside the canvas without cropping                    |
| Max file size   | Prefer under 10 KB                                        |
| Location        | `public/icons/<serviceId>.webp`                           |
| Reference       | `icon` field in `src/db/services.json`                    |
| Transparency    | Preserved (icons render on the dark card background)      |

- The `serviceId` is the numeric `id` of the service in `services.json` (e.g. `/icons/12.webp`)

## How to Contribute

Contributions are welcome! If you know of any missing service or want to improve the application, feel free to open a pull request.

When adding a service:

1. Add the entry to `src/db/services.json` with its original-language `title`, bilingual `description`, valid `category` and `platform`, and canonical HTTPS `downloadLink`.
2. Add its icon to `public/icons/<serviceId>.webp` per the specifications above.
3. Run `npm run check` before opening the pull request.

As always developed with ❤️

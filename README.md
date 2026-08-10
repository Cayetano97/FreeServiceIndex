# Free Service Index

![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![Preact](https://img.shields.io/badge/preact-%236732F6.svg?style=for-the-badge&logo=preact&logoColor=white)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)

**Free Service Index** is a directory gathering the best free services, tools, and applications to enjoy the internet.


## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (version 20.19+ or 22.12+)
- npm or yarn

### Available Scripts

| Command          | Description                                |
| :--------------- | :----------------------------------------- |
| `npm run dev`    | Start the development server               |
| `npm run build`  | Type-check and build for production        |
| `npm run preview`| Preview the production build locally       |

## Service Icons

Icons are committed to the repository and served locally — no requests are made to third-party hosts at runtime.

### Specifications

| Property        | Specification                                             |
| :-------------- | :-------------------------------------------------------- |
| Format          | WebP (`*.webp`)                                           |
| Max dimension   | 64 × 64 px (fit inside, no upscaling)                     |
| Max file size   | ≈ 4 KB (guide; keep under ~10 KB)                         |
| Location        | `public/icons/<serviceId>.webp`                           |
| Reference       | `icon` field in `src/db/services.json`                    |
| Transparency    | Preserved (icons render on the dark card background)      |

- The `serviceId` is the numeric `id` of the service in `services.json` (e.g. `/icons/12.webp`)

## How to Contribute

Contributions are welcome! If you know of any missing service or want to improve the application, feel free to open a pull request.

When adding a service:

1. Add the entry to `src/db/services.json` with its original-language `title` and a bilingual `description`.
2. Add its icon to `public/icons/<serviceId>.webp` per the specifications above.

As always developed with ❤️

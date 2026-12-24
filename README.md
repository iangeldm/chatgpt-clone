<div align="center">

# ChatGPT Clone

### A minimal ChatGPT-style chat with streaming answers

[![CI](https://github.com/iangeldm/chatgpt-clone/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/iangeldm/chatgpt-clone/actions/workflows/ci.yml)
[![Version](https://img.shields.io/badge/version-0.2.0-10B981)](CHANGELOG.md)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/license-MIT-000000)](LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-iangeldm-FFDD00?logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/iangeldm)

[**Getting started**](#getting-started) &nbsp;•&nbsp;
[**Changelog**](CHANGELOG.md) &nbsp;•&nbsp;
[**Contributing**](CONTRIBUTING.md) &nbsp;•&nbsp;
[**Support**](#support-the-project)

<!-- Preview image: add it here, 880 px wide -->

</div>

---

## What it is

A small chat built to learn how the OpenAI API works from a Next.js app: you write a
message and the answer appears word by word as the model produces it.

- **Streaming** from the server to the page.
- **The key stays on the server**: the browser only talks to `/api/chat`.
- **One screen**, without history or accounts: closing the page clears the conversation.

## Stack

[Next.js](https://nextjs.org/) with the App Router and [React](https://react.dev/). The
[AI SDK](https://ai-sdk.dev/) connects the page (`useChat`) and the route
(`streamText`) with OpenAI, and [Tailwind CSS](https://tailwindcss.com/) does the styling.

## Getting started

Requirements:

- **Node.js** 26.13.0 or later (the version is in `.nvmrc`)
- **pnpm** 12.30.1 (set in `packageManager`; don't use npm or yarn)
- An [OpenAI API key](https://platform.openai.com/api-keys)

```bash
git clone https://github.com/iangeldm/chatgpt-clone.git
cd chatgpt-clone
pnpm install
cp .env.example .env.local
pnpm dev
```

Set `OPENAI_API_KEY` in `.env.local`. OpenAI charges for each message.

| Command               | What it does                                  |
| --------------------- | --------------------------------------------- |
| `pnpm dev`            | Development server on `http://localhost:3000` |
| `pnpm build`          | Production build                              |
| `pnpm start`          | Serve the production build                    |
| `pnpm check`          | Type check                                    |
| `pnpm lint`           | Lint                                          |
| `pnpm eslint`         | Lint                                          |
| `pnpm eslint:fix`     | Lint and fix                                  |
| `pnpm prettier`       | Format the code                               |
| `pnpm prettier:check` | Check the formatting without writing          |

## Structure

```text
src/
├── app/            routes and the /api/chat endpoint
├── config/         site.ts: identity and SEO
├── features/chat/  chat form
└── styles/         global CSS
```

## Documentation

| Document                             | Contents                                           |
| ------------------------------------ | -------------------------------------------------- |
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | How to contribute: bugs, branches, commits and PRs |
| [`SECURITY.md`](SECURITY.md)         | How to report a vulnerability privately            |
| [`CHANGELOG.md`](CHANGELOG.md)       | History of changes                                 |

## Support the project

If ChatGPT Clone is useful to you, you can buy me a coffee or give the repo a star ⭐.

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-Support%20ChatGPT%20Clone-FFDD00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/iangeldm)

## License

Code released under the [MIT](LICENSE) license. You can use, copy, modify and
distribute it for anything you like, on one condition: keep the copyright notice.

## Author

**Angel De La Torre**

- GitHub: [@iangeldm](https://github.com/iangeldm)
- LinkedIn: [@iangeldm](https://www.linkedin.com/in/iangeldm)
- X: [@iangeldm](https://x.com/iangeldm)
- Website: [angeldm.dev](https://angeldm.dev)

---

<div align="center">

If anything in this repo helped you, leave a star ⭐

A project by [Angel DM](https://angeldm.dev)

</div>

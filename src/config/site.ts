/** Single source of truth for the project's identity, SEO and author data. */
export const SITE = {
  info: {
    name: "ChatGPT Clone",
    description:
      "A ChatGPT-style chat built with Next.js, the Vercel AI SDK and the OpenAI API."
  },

  author: {
    name: "Angel DM",
    url: "https://iangeldm.com",
    github: "https://github.com/iangeldm",
    twitterHandle: "@iangeldm"
  },

  repository: "https://github.com/iangeldm/chatgpt-clone",

  seo: {
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
    title: "ChatGPT Clone",
    titleTemplate: "%s | ChatGPT Clone",
    description:
      "A ChatGPT-style chat built with Next.js, the Vercel AI SDK and the OpenAI API.",
    lang: "en",
    locale: "en_US",
    keywords: ["chatgpt", "openai", "ai sdk", "nextjs"]
  }
} as const

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## AI Blog Generator

An AI-powered blog generator that uses OpenRouter to access multiple AI models (OpenAI, Anthropic, Google, etc.) to create detailed, SEO-optimized blog posts based on keywords.

## Getting Started

### Prerequisites

- Node.js 18+ installed
- An OpenRouter API key ([Get one here](https://openrouter.ai/keys))

### Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# OpenRouter API Key
OPENROUTER_API_KEY=your_openrouter_api_key_here

# Optional: App URL for analytics (defaults to localhost:3000)
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Firebase Configuration (if using authentication)
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_firebase_project_id

# Stripe Configuration (if using payments)
STRIPE_SECRET_KEY=your_stripe_secret_key
```

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

3. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Getting Your OpenRouter API Key

1. Visit [OpenRouter](https://openrouter.ai/keys)
2. Sign in or create an account
3. Click "Create Key" to generate a new API key
4. Copy the API key and add it to your `.env.local` file as `OPENROUTER_API_KEY`
5. Add credits to your OpenRouter account (pay-as-you-go pricing)

### Available Models

OpenRouter provides access to multiple AI models. You can change the model in `src/app/api/generate-blog/route.js` (line 45). Some popular options:

- `openai/gpt-3.5-turbo` - Fast and cost-effective (default)
- `openai/gpt-4` - Higher quality, more expensive
- `anthropic/claude-3-haiku` - Fast Claude model
- `anthropic/claude-3-sonnet` - Balanced Claude model
- `google/gemini-pro` - Google's Gemini model
- `meta-llama/llama-3-8b-instruct` - Open-source option

See all available models at [OpenRouter Models](https://openrouter.ai/models)

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

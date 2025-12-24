# Sora Video Generator

A professional SaaS application for generating AI videos using the Sora 2 API.

## Features

- **Model Selection**: Toggle between Sora 2 Standard (speed) and Sora 2 Pro (quality)
- **Duration Control**: Choose 10s, 15s, or 25s video duration
- **Prompt Engineering**: Text-to-Video with negative prompt support
- **Developer Mode**: Advanced JSON editor for fine-tuned control
- **Modern UI**: Dark mode, responsive design, real-time progress tracking
- **Professional**: Built with Next.js 14, TypeScript, and Tailwind CSS

## Project Structure

```
├── app/
│   ├── api/
│   │   └── generate/
│   │       └── route.ts          # API endpoint for Sora integration
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Main page
│   └── globals.css               # Global styles
├── components/
│   ├── VideoGeneratorForm.tsx    # Main form component
│   ├── VideoPlayer.tsx           # Video preview player
│   └── JsonEditor.tsx            # JSON editor for dev mode
├── .env.local                    # Environment variables
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## Installation

```bash
# Install dependencies
npm install

# Configure environment variables
# Edit .env.local and add your Sora API key
SORA_API_KEY=your_api_key_here
SORA_API_ENDPOINT=https://api.openai.com/v1/sora/generate

# Run development server
npm run dev

# Build for production
npm run build
npm start
```

## API Integration

### Request Payload Example

```json
{
  "model": "sora-2-standard",
  "prompt": "A serene beach at sunset with waves gently crashing",
  "negative_prompt": "people, buildings, cars",
  "duration": 15,
  "quality": "standard",
  "resolution": "1920x1080"
}
```

### Response Example

```json
{
  "videoUrl": "https://example.com/video.mp4",
  "metadata": {
    "id": "vid_123",
    "status": "completed",
    "model": "sora-2-standard",
    "duration": 15
  }
}
```

## Deployment

Deploy to Vercel:

```bash
vercel deploy --prod
```

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI**: React 18
- **API Client**: Axios
- **Syntax Highlighting**: react-syntax-highlighter

## License

MIT

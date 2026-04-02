# Text-to-Image App

A modern web application that converts text prompts into AI-generated images using Hugging Face's Stable Diffusion model. Built with React, Vite, and integrated with the Hugging Face Inference API.

## Features

- 🎨 Generate stunning images from text descriptions
- ⚡ Fast and responsive UI with real-time feedback
- 🔄 Loading states and error handling
- 📱 Fully responsive design
- 🎯 Clean and modern user interface

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- A Hugging Face account with an API token

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Get Your Hugging Face API Token

1. Go to [Hugging Face Settings](https://huggingface.co/settings/tokens)
2. Click "New token"
3. Select "Read" access level
4. Copy your token

### 3. Configure Environment Variables

Create a `.env.local` file in the project root (copy from `.env.example`):

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your Hugging Face API token:

```
VITE_HF_API_KEY=your_actual_token_here
```

**⚠️ Important:** Never commit `.env.local` to GitHub. It's already in `.gitignore`.

## Development

Run the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Building for Production

Build the app:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Deployment Options

### Option A: Deploy to Vercel

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Click "Import Project" and select your repository
4. Add environment variable `VITE_HF_API_KEY` in Vercel dashboard
5. Click "Deploy"

### Option B: Deploy to Netlify

1. Build the project:
   ```bash
   npm run build
   ```

2. Go to [Netlify](https://netlify.com)
3. Click "Deploy manually"
4. Drag and drop the `dist` folder
5. Go to Site Settings → Build & Deploy → Environment
6. Add `VITE_HF_API_KEY` environment variable
7. Redeploy the site

## Project Structure

```
src/
├── App.jsx           # Main React component
├── App.css           # App styling
├── index.css         # Global styles
├── main.jsx          # Entry point
└── assets/           # Static assets
```

## How It Works

1. User enters a text prompt in the input field
2. The app sends a POST request to Hugging Face's API
3. Stable Diffusion XL generates the image
4. The image is displayed in the preview area
5. Loading states and error handling provide user feedback

## API Model

This app uses **Stable Diffusion XL** from Stability AI:
- Model: `stabilityai/stable-diffusion-xl-base-1.0`
- Provider: Hugging Face Inference API

## Technologies Used

- **React** - UI library
- **Vite** - Build tool and dev server
- **CSS3** - Styling with gradients and animations
- **Hugging Face API** - AI image generation

## Troubleshooting

### "API key not configured" error
- Ensure `.env.local` file exists
- Check that `VITE_HF_API_KEY` is set correctly
- Make sure there are no extra spaces or quotes

### Images not generating
- Verify your Hugging Face token is valid
- Check that your token has "read" access
- The model may be loading - wait a moment and try again
- Check browser console for detailed error messages

## License

MIT

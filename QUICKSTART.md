# Quick Start Guide

## 1️⃣ Setup (2 minutes)

```bash
# Install dependencies
npm install

# Copy environment template
cp .env.example .env.local

# Edit .env.local with your Hugging Face API token
# Go to https://huggingface.co/settings/tokens and create a token
```

## 2️⃣ Get API Token (3 minutes)

1. Visit [Hugging Face Settings - Tokens](https://huggingface.co/settings/tokens)
2. Click "New token"
3. Name: "text-to-image-app"
4. Access level: "Read"
5. Copy the token
6. Paste it into `.env.local`:
   ```
   VITE_HF_API_KEY=your_token_here
   ```

## 3️⃣ Run Development Server (1 minute)

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser

## 4️⃣ Test the App (2 minutes)

1. Type a prompt: "a beautiful sunset over mountains"
2. Click "Generate Art"
3. Wait for the image (10-30 seconds)
4. See your generated image appear!

## 5️⃣ Build for Production (1 minute)

```bash
npm run build
```

This creates a `dist` folder ready for deployment.

## 6️⃣ Deploy to Vercel (3 minutes)

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

---

## Useful Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Check code quality |

## Example Prompts to Try

- "A futuristic city at night"
- "A cat wearing sunglasses"
- "An alien landscape with purple sky"
- "A cozy library with fireplace"
- "A dragon flying through clouds"

## Common Issues

**Problem:** "API key not configured"
- **Solution:** Make sure `.env.local` file exists and contains your API key

**Problem:** Images won't generate
- **Solution:** Check that your Hugging Face token is valid at https://huggingface.co/settings/tokens

**Problem:** Slow generation
- **Solution:** This is normal (10-30 seconds). The model is processing your request.

## Need Help?

- Check [README.md](./README.md) for detailed documentation
- See [DEPLOYMENT.md](./DEPLOYMENT.md) for deployment help
- Visit [Hugging Face Docs](https://huggingface.co/docs/api-inference) for API details

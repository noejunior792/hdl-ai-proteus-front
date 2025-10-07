# HDL AI Proteus

Transform natural language into VHDL/Verilog code using AI.

## What it does

- Describe circuits in plain English
- Get production-ready HDL code
- Support for multiple AI providers (OpenAI, Anthropic, Google AI, Ollama)
- Download VHDL or Verilog files

## Quick Start

```bash
git clone https://github.com/noejunior792/hdl-ai-proteus-front.git
cd hdl-ai-proteus-front
npm install
cp .env.example .env.local
# Add your API key to .env.local
npm run dev
```

Open http://localhost:3000

## Example

**Input:** "Create an 8-bit counter with reset"

**Output:** Complete VHDL/Verilog counter module ready for synthesis

## API Keys

Get keys from:
- [OpenAI](https://platform.openai.com/api-keys)
- [Anthropic](https://console.anthropic.com/)
- [Google AI](https://aistudio.google.com/app/apikey)
- [Ollama](https://ollama.ai/) (local, free)

Add to `.env.local`:
```env
NEXT_PUBLIC_OPENAI_API_KEY=your_key_here
```

## Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/hdl-ai-proteus-front)

## Tech Stack

- Next.js 14 + TypeScript
- Tailwind CSS
- Framer Motion

## License

MIT
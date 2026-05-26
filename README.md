<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/smouj/kimari-local-ai/main/apps/gateway-dashboard/public/kimari-logo.png">
    <img alt="Kimari" src="https://raw.githubusercontent.com/smouj/kimari-local-ai/main/apps/gateway-dashboard/public/kimari-logo.png" width="120">
  </picture>
</p>

<h1 align="center">Kimari CLI</h1>

<p align="center">
  <strong>Command-line interface for Kimari Local AI</strong><br>
  LLM inference gateway for consumer GPUs
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@kimari-ai/cli"><img src="https://img.shields.io/npm/v/@kimari-ai/cli?color=000&label=" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/@kimari-ai/cli"><img src="https://img.shields.io/npm/dt/@kimari-ai/cli?color=000" alt="downloads"></a>
  <a href="https://nodejs.org"><img src="https://img.shields.io/node/v/@kimari-ai/cli?color=000" alt="node"></a>
  <a href="./LICENSE"><img src="https://img.shields.io/npm/l/@kimari-ai/cli?color=000" alt="license"></a>
  <a href="https://github.com/kimari-ai/kimari-ai-cli/stargazers"><img src="https://img.shields.io/github/stars/kimari-ai/kimari-ai-cli?color=000" alt="stars"></a>
</p>

---

## Install

```bash
npm install -g @kimari-ai/cli
```

Then set up the Python backend:

```bash
git clone https://github.com/smouj/kimari-local-ai.git ~/.kimari/kimari-local-ai
cd ~/.kimari/kimari-local-ai
pip install -e .
```

## Quick Start

```bash
kimari doctor              # System diagnostics
kimari server start        # Start inference server
kimari models download --model Qwen3-4B  # Download a model
kimari chat --profile default           # Start chatting
kimari dashboard           # Open web UI
```

## Commands

| Command | Description |
|---|---|
| `kimari doctor` | Full system diagnostics |
| `kimari server start` | Start llama.cpp inference server |
| `kimari server stop` | Stop server gracefully |
| `kimari server status` | Server health and uptime |
| `kimari models list` | List downloaded GGUF models |
| `kimari models download` | Download a model from HuggingFace |
| `kimari chat` | Interactive chat or single prompt |
| `kimari benchmark` | Performance benchmarks |
| `kimari system` | Live resource monitor |
| `kimari profiles` | Manage GPU profiles |
| `kimari config` | View/edit configuration |
| `kimari dashboard` | Open web dashboard |

## How It Works

```
npm (kimari) → Node.js wrapper → Python CLI → llama.cpp → GPU
```

The CLI is a lightweight Node.js wrapper delegating to the Python backend. npm handles distribution and updates; Python handles GPU inference and model management.

## Requirements

- **Linux** (Ubuntu 20.04+, Debian 11+)
- **NVIDIA GPU** with CUDA 12+
- **Python** 3.10+ · **Node.js** 18+

## Related

- [Kimari Local AI](https://github.com/smouj/kimari-local-ai) — Main repo
- [Kimari Dashboard](https://github.com/smouj/kimari-local-ai/tree/main/apps/gateway-dashboard) — Web UI

## License

Apache-2.0 © [Kimari AI](https://github.com/kimari-ai)

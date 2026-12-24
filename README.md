# Quantum Krump

> **🌐 Research portal: [arunnadarasa.github.io/quantumkrump](https://arunnadarasa.github.io/quantumkrump/) · ⚡ Live Unitree G1 MuJoCo WebAssembly Lab: [arunnadarasa.github.io/quantumkrump/krumprobot-live](https://arunnadarasa.github.io/quantumkrump/krumprobot-live/)**
>
> This `main` branch holds the original **Quantinuum Bradford Hackathon 2025** prototype (2nd Place, Open Innovation Track). The project has since grown into a full research programme. Papers, figures, interactive demos, and sealed benchmark receipts are published on the [`gh-pages`](https://github.com/arunnadarasa/quantumkrump/tree/gh-pages) branch.

## 📄 Open-Access Papers (December 2026)

| Paper | Pages | PDF |
| :--- | :---: | :--- |
| Quantum Krump: Master Reference Monograph (10 languages) | 84 | [EN](https://arunnadarasa.github.io/quantumkrump/downloads/quantum-krump-preprint.pdf) |
| Global Dance Quantum Advantage (+ EN/FR 1-page briefs) | 24 | [PDF](https://arunnadarasa.github.io/quantumkrump/downloads/dance-quantum-advantage-paper.pdf) |
| Toward Physical AI Quantum Advantage (+ 1-page brief) | 21 | [PDF](https://arunnadarasa.github.io/quantumkrump/downloads/physical-ai-quantum-advantage-paper.pdf) |
| Functorial Krump: Applied Category Theory | 28 | [PDF](https://arunnadarasa.github.io/quantumkrump/downloads/categorical-krump-choreography-paper.pdf) |
| KrumpRobot: Humanoid Physical AI (zero quantum circuits + [live WASM lab](https://arunnadarasa.github.io/quantumkrump/krumprobot-live/)) | 44 | [PDF](https://arunnadarasa.github.io/quantumkrump/downloads/krumprobot-physical-ai-paper.pdf) |
| Embodied Quantum Pedagogy | 18 | [PDF](https://arunnadarasa.github.io/quantumkrump/downloads/quantum-krump-pedagogy-paper.pdf) |
| Krump SwarmWorld: Collective Intelligence | 15 | [PDF](https://arunnadarasa.github.io/quantumkrump/downloads/krump-swarmworld-paper.pdf) |

**At a glance:** 114/114 machine-checked `Lean 4.35.0` theorems · 538,624 physical QPU shots across three 156-qubit IBM Heron r2 processors (`ibm_fez`, `ibm_kingston`, `ibm_marrakesh`) · Quantinuum `Helios-1E-lite` emulation (0 physical trapped-ion shots) · 51 audited benchmark lanes · `MuJoCo 4.0.1` & client-side `MuJoCo WebAssembly` Unitree G1 digital twin (`MimicNow × KrumpRobot` & `INTACT-KRWM` / `INTACT-Zero`, 0 physical robot trials to date) · Knowledge Graph `v3.10.0` (`133` nodes, `279` edges).

**Authors:** Arun Nadarasa & Dakota Simao, with Kemono Lebe-Riot.

---

## Original Hackathon Prototype (2025)

A quantum computing platform that fuses quantum circuit execution with Krump dance choreography generation, powered by Guppy quantum programming and Selene quantum emulation.

![Quantum Krump](https://img.shields.io/badge/Quantum-Krump-blueviolet) ![React](https://img.shields.io/badge/React-18-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Fly.io](https://img.shields.io/badge/Fly.io-Quantum%20Service-purple)

## 🎯 Overview

Quantum Krump translates quantum measurement outcomes into expressive Krump dance moves. Run real quantum circuits on a Selene-powered backend and watch as superposition collapses into choreography.

### Key Features

- **Quantum Circuit Execution** — Run pre-built circuits (Bell State, GHZ, Teleportation, Grover's) or custom Guppy code via a Python quantum service on Fly.io
- **Krump Choreography Generation** — Map quantum measurement bitstrings to Krump dance moves (Stomp, Chest Pop, Arm Swing, Jab)
- **AI Quantum Assistant** — Streaming AI chat for circuit suggestions, debugging, and quantum theory explanations
- **Circuit Generator** — AI-powered circuit generation for real-world use cases across domains (finance, healthcare, logistics, etc.)
- **Interactive Bloch Sphere** — 3D visualization of quantum states
- **Job Queue** — Track circuit execution history with timing and results

## 🏗 Architecture

```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│  React Frontend │────▶│  Lovable Cloud   │────▶│ Python Quantum  │
│  (Lovable)      │     │  Edge Functions  │     │ Service (Fly.io)│
│                 │◀────│                  │◀────│ Guppy + Selene  │
└─────────────────┘     └──────────────────┘     └─────────────────┘
```

- **Frontend**: React + TypeScript + Tailwind CSS + Three.js (Bloch Sphere)
- **Backend**: Lovable Cloud (Supabase) — auth, database, edge functions
- **Quantum Service**: Python FastAPI on Fly.io — Guppy compilation + Selene emulation

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or bun

### Local Development

```bash
git clone <repo-url>
cd <project>
npm install
npm run dev
```

### Environment Variables

Automatically configured by Lovable Cloud:

| Variable | Description |
|----------|-------------|
| `VITE_SUPABASE_URL` | Backend API URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Backend public key |

### Quantum Service (Fly.io)

The quantum execution backend runs on Fly.io with auto-stop enabled. Cold starts take ~5-6 seconds — the frontend handles this with automatic retry logic.

## 📊 Supported Circuits

| Circuit | Qubits | Description |
|---------|--------|-------------|
| Bell State | 2 | Entangled qubit pair |
| GHZ State | 3 | Maximal 3-qubit entanglement |
| Quantum Teleportation | 3 | Quantum state transfer |
| Grover's Algorithm | 2 | Quantum search |
| Krump Choreography | 3 | Dance move generation |

## 🔧 Tech Stack

- **React 18** + **TypeScript**
- **Tailwind CSS** + **shadcn/ui**
- **Three.js** (via @react-three/fiber) — 3D Bloch Sphere
- **Recharts** — Result visualization
- **React Router** — Navigation
- **TanStack Query** — Data fetching
- **Lovable Cloud** — Auth, database, edge functions
- **Fly.io** — Quantum service hosting

## 📖 Usage

1. Sign up at `/auth`
2. Select a circuit template or write custom Guppy code
3. Configure backend type and shot count
4. Execute and view measurement results
5. For Krump circuits, see generated choreography sequences
6. Use the AI assistant for help

## 🔗 Resources

- [Guppy Documentation](https://docs.quantinuum.com/guppy/)
- [Selene GitHub](https://github.com/CQCL/selene)
- [Lovable Docs](https://docs.lovable.dev/)

## 📄 License

This project is proprietary. All rights reserved.

---

Built with ❤️ using Guppy, Selene, and Lovable

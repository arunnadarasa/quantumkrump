# Quantum Krump & KrumpRobot — Academic Research Portal (`gh-pages`)

**Live site: https://arunnadarasa.github.io/quantumkrump/**

This `gh-pages` branch serves the static open-access research portal for **Quantum Krump** (**Arun Nadarasa**, **Dakota Simao** & **Kemono Lebe-Riot**). The original Quantinuum Bradford Hackathon 2025 prototype (2nd Place, Open Innovation Track) is preserved on [`main`](https://github.com/arunnadarasa/quantumkrump/tree/main).

## At a Glance

| Metric | Value |
| :--- | :--- |
| Machine-checked theorems | **114/114** zero-`sorry` (`Lean 4.35.0`, `LeanKrump v2.0.0`) |
| Physical superconducting QPU shots | **538,624** in 190.0 s across 156-qubit IBM Heron r2 (`ibm_fez`, `ibm_kingston`, `ibm_marrakesh`) |
| Trapped-ion work | Quantinuum `Helios-1E-lite` & Modal `selene_sim` emulation (**0 physical trapped-ion shots**) |
| Audited benchmark lanes | **51** (JSON receipts in [`receipts/`](receipts/), including `Lane K339` `TypeSafe Jev 1.16` LTSafe 6-lane replication, `Lane K340` `INTACT-KRWM` / `INTACT-Zero` search-free humanoid control & `Lane K341` `MimicNow × KrumpRobot` equivariant self-colliding G1 tracking + live [`krumprobot-live/`](krumprobot-live/) `MuJoCo WebAssembly` lab) |
| Robotics | `MuJoCo 4.0.1` + live client-side `MuJoCo 3.15.0 WebAssembly` Unitree G1 digital twin (`9/9` self-colliding G1 survival, `47.05 mm` `60 s` uncut endurance, `−84.6%` & `−98.3%` `GapNet` `CBF-QP` self-collisions, `0.459 ms` `INTACT-Direct`, `12/12` uncut medley; **0 physical robot trials to date**) |
| Knowledge graph | `v3.10.0` — 133 nodes, 279 edges |

All quantum-advantage claims follow a referee-calibrated *"Toward …"* framing with Gate G4 classical baselines (`1D MPS/DMRG`, `Selected-CI`, `Parallel-Tempering MCMC`, `Simulated Annealing`) disclosed alongside every result.

## Publication Suite ([`downloads/`](downloads/))

| Paper | Pages | Focus |
| :--- | :---: | :--- |
| [Master Reference Monograph](downloads/quantum-krump-preprint.pdf) | 84 | Full curriculum, proofs and benchmarks. Translated editions: [FR](downloads/quantum-krump-preprint-fr.pdf) · [DE](downloads/quantum-krump-preprint-de.pdf) · [NL](downloads/quantum-krump-preprint-nl.pdf) · [JA](downloads/quantum-krump-preprint-ja.pdf) · [KO](downloads/quantum-krump-preprint-ko.pdf) · [ZH](downloads/quantum-krump-preprint-zh.pdf) · [FIL](downloads/quantum-krump-preprint-fil.pdf) · [HI](downloads/quantum-krump-preprint-hi.pdf) · [TA](downloads/quantum-krump-preprint-ta.pdf) · archival [v1](downloads/quantum-krump-preprint-v1.pdf) |
| [Global Dance Quantum Advantage](downloads/dance-quantum-advantage-paper.pdf) | 24 | Zero-cue ensemble coordination, certified chance, logical QED break-even, one-shot motif learning. 1-page briefs: [EN](downloads/dance-quantum-advantage-executive-summary.pdf) · [FR](downloads/dance-quantum-advantage-executive-summary-fr.pdf) |
| [Toward Physical AI Quantum Advantage](downloads/physical-ai-quantum-advantage-paper.pdf) | 21 | Benesh symbolic safety firewall, `[[6,4,2]]` 4-humanoid QED, 3-axis OPM-MMG sensing, beyond-FCI 56-qubit dual-materials SQD. [1-page brief](downloads/physical-ai-quantum-advantage-executive-summary.pdf) |
| [Functorial Krump](downloads/categorical-krump-choreography-paper.pdf) | 28 | Dagger-compact Frobenius calculus for multi-track choreography |
| [KrumpRobot](downloads/krumprobot-physical-ai-paper.pdf) | 44 | Humanoid Physical AI with **zero quantum circuits** (`MimicNow × KrumpRobot` + [live `MuJoCo WASM` lab](krumprobot-live/), `INTACT-KRWM` / `INTACT-Zero`, `Platonic-KRWM`, `KrumpAhead-CFM`, `Contact-UAN`, `ALERT`/`VAPS`, `CBF-QP`) |
| [Embodied Quantum Pedagogy](downloads/quantum-krump-pedagogy-paper.pdf) | 18 | 90-minute classroom delivery and Benesh rehearsal cards |
| [Krump SwarmWorld](downloads/krump-swarmworld-paper.pdf) | 15 | Falsifiable stigmergic evolution across Session collectives |

## Interactive Modules (`index.html`, `assets/app.js`, `krumprobot-live/`)

- **Live Client-Side `MuJoCo WebAssembly` + JavaScript Policy Humanoid Lab ([`krumprobot-live/`](krumprobot-live/))**: 29-DoF Unitree G1 tracking 10 original 140 BPM *Fractured Cosmos*, 5-line Benesh (`BMN2G1`), sagittal-mirror, and `KrumpFlow-CFM-v2` clips live in the browser (`50 Hz` policy, `4 × 5 ms` physics substeps, interactive mouse/touch robot pushing, and `μ ∈ [0.10, 1.50]` ground-friction slider; zero `BONES-SEED` clips redistributed).
- 3D Bloch Kinesphere simulator with Krump gate presets (`STOMP · H`, `JAB · X`, `CHEST POP · Z`, `ARM SWING · Rx(π/2)`).
- Laban Effort × Krump × Quantum mapper and 5-line Benesh stave viewer.
- In-panel PDF reader for every paper, with 10-language monograph selector and BibTeX export.
- 27 benchmark figures (`Fig. WM-1` to `Fig. WM-27`) with interactive ECharts and high-resolution PNG zoom.
- Interactive knowledge-graph explorer (`v3.10.0`).

## Provenance Receipts ([`receipts/`](receipts/))

Timestamped JSON receipts for the benchmark lanes (`K301`–`K341`, most SHA-256 sealed), including IBM Heron r2 job IDs, Quantinuum Nexus job IDs, `Lean 4` verification, `PySCF`, `MuJoCo` (`MimicNow × KrumpRobot`, `INTACT-KRWM` / `INTACT-Zero`), and `TypeSafe Jev 1.16` LTSafe replication runs.

## Citation

```bibtex
@article{nadarasa2026quantumkrump,
  title  = {Quantum Krump: Teaching Superposition, Entanglement and Interference through Krump, Laban Movement Analysis and Applied Category Theory},
  author = {Nadarasa, Arun and Simao, Dakota},
  year   = {2026},
  month  = {December},
  url    = {https://arunnadarasa.github.io/quantumkrump/downloads/quantum-krump-preprint.pdf}
}
```

Per-paper BibTeX entries are available in the portal's **Cite** section.

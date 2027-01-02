# fp-audit-probe — Open-Audit Browser Fingerprint & CDP Leak Probe

[![Benchmark Matrix](https://img.shields.io/badge/2026_Benchmark-102%2F102_PASS-22A2FF)](https://aismartautomate.com/en/benchmark/antidetect-fingerprint-matrix/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)

Lightweight, 100% client-side verification probe for auditing browser fingerprint coherence, CDP `Runtime.enable` leaks, WebGPU vs WebGL hardware alignment, and Main Thread vs Web Worker parity.

- **Live Browser Tool (Zero Upload):** https://aismartautomate.com/en/tools/stealth-and-cdp-leak-checker
- **2026 Antidetect Benchmark Matrix (JSON & CSV Dataset):** https://aismartautomate.com/en/benchmark/antidetect-fingerprint-matrix/
- **Official Proof Suite (102/102 Technical & 15/15 Public Checkers):** https://aismartautomate.com/en/browser/proof/
- **Anti-Detect & CDP Error Fix Guides:** https://aismartautomate.com/en/fixes/
- **AI Smart Browser v1.0.15 (Chromium 158 + Camoufox 158):** https://aismartautomate.com/en/browser/
- **AI Smart Tool v1.2.0 (177 Web + 60 No-ADB Android + MCP 3.0 43 Tools):** https://aismartautomate.com/en/tool/

## What It Checks

1. `navigator.webdriver` native flag inspection
2. CDP `Runtime.enable` `console.debug` Error stack getter trap
3. WebGL `UNMASKED_RENDERER_WEBGL` vs WebGPU `GPUAdapterInfo` alignment
4. Main Thread vs Dedicated Web Worker parity (`userAgent`, `hardwareConcurrency`, IANA `timeZone`)

## Reference Benchmark Data & Multilingual Guides

Download the machine-readable 2026 benchmark dataset (CC-BY-4.0):
- HuggingFace Dataset Mirror: https://huggingface.co/datasets/AISMARTHUB/browser-architecture-benchmark-2026
- JSON: `https://aismartautomate.com/benchmark/antidetect-benchmark-2026.json`
- CSV: `https://aismartautomate.com/benchmark/antidetect-benchmark-2026.csv`
- 2027 Isolation, WebGPU Parity & Multi-Domain Report: [docs/BENCHMARK_2027_REPORT.md](docs/BENCHMARK_2027_REPORT.md)
- English Architecture & TCO Deep-Dive: [docs/ARCHITECTURE_BENCHMARK_2026_EN.md](docs/ARCHITECTURE_BENCHMARK_2026_EN.md)
- 简体中文跨境防关联与免ADB群控技术文档: [docs/CN_CROSSBORDER_BENCHMARK_2026_ZH.md](docs/CN_CROSSBORDER_BENCHMARK_2026_ZH.md)
- White-Label OEM / Bulk Key API: [English](https://aismartautomate.com/en/oem/) · [简体中文](https://aismartautomate.com/zh/oem/) · [Tiếng Việt](https://aismartautomate.com/oem/)

## AI Smart Hub HQ (aismarthub) — Specialized `.com` Engineering Ecosystem

- **Parent Corporate Hub (`aismarthub` / `aismarthubhq.com`):** [AI Smart Hub — aismarthub](https://aismarthubhq.com/) ([Tiếng Việt](https://aismarthubhq.com/vi/))
- **Automation, Browser & No-ADB Phone Farm (`aismartautomate`):** [AI Smart Automate — aismartautomate](https://aismartautomate.com/) ([Tiếng Việt](https://aismartautomate.com/vi/))
- **Enterprise 3D Product TVCs & 10-Dept AI OS (`aismartcorp`):** [AI Smart Corp — aismartcorp](https://aismartcorp.com/) ([Showreel 34 TVC 3D Tiếng Việt](https://aismartcorp.com/vi/))
- **0-VRAM Browser AI Cinema & Micro-Drama Studio (`aismartcinema`):** [AI Smart Cinema — aismartcinema](https://aismartcinema.com/) ([Live Film Showcase](https://aismartcinema.com/en/showcase) · [Tiếng Việt](https://aismartcinema.com/vi/))

Maintained by [AI Smart Hub HQ (aismarthub)](https://aismarthubhq.com/) — ecosystem portals: `aismarthub`, `aismartautomate`, `aismartcorp`, `aismartcinema`.

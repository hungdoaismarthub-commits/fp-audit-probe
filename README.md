# fp-audit-probe — Open-Audit Browser Fingerprint & CDP Leak Probe

[![Benchmark Matrix](https://img.shields.io/badge/2026_Benchmark-102%2F102_PASS-22A2FF)](https://aismartautomate.com/en/benchmark/antidetect-fingerprint-matrix/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)

Lightweight, 100% client-side verification probe for auditing browser fingerprint coherence, CDP `Runtime.enable` leaks, WebGPU vs WebGL hardware alignment, and Main Thread vs Web Worker parity.

- **Live Browser Tool (Zero Upload):** https://aismartautomate.com/en/tools/stealth-and-cdp-leak-checker
- **2026 Antidetect Benchmark Matrix (JSON & CSV Dataset):** https://aismartautomate.com/en/benchmark/antidetect-fingerprint-matrix/
- **Official Proof Suite (102/102 Technical & 15/15 Public Checkers):** https://aismartautomate.com/en/browser/proof/
- **Anti-Detect & CDP Error Fix Guides:** https://aismartautomate.com/en/fixes/
- **AI Smart Browser v1.0.14 (Chromium 158 + Camoufox 158):** https://aismartautomate.com/en/browser/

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
- English Architecture & TCO Deep-Dive: [docs/ARCHITECTURE_BENCHMARK_2026_EN.md](docs/ARCHITECTURE_BENCHMARK_2026_EN.md)
- 简体中文跨境防关联与免ADB群控技术文档: [docs/CN_CROSSBORDER_BENCHMARK_2026_ZH.md](docs/CN_CROSSBORDER_BENCHMARK_2026_ZH.md)
- White-Label OEM / Bulk Key API: [English](https://aismartautomate.com/en/oem/) · [简体中文](https://aismartautomate.com/zh/oem/) · [Tiếng Việt](https://aismartautomate.com/oem/)

## AI Smart Hub HQ — Specialized `.com` Engineering Ecosystem

- **Parent Corporate Hub:** [AI Smart Hub HQ](https://aismarthubhq.com/)
- **Automation, Browser & No-ADB Phone Farm:** [AI Smart Automate](https://aismartautomate.com/)
- **Enterprise 3D Product TVCs & 10-Dept AI OS:** [AI Smart Corp](https://aismartcorp.com/) ([30+ Live 3D TVCs Showreel](https://aismartcorp.com/en/tvc))
- **0-VRAM Browser AI Cinema & Micro-Drama Studio:** [AI Smart Cinema](https://aismartcinema.com/) ([Live Film Showcase](https://aismartcinema.com/en/showcase))

Maintained by [AI Smart Hub HQ](https://aismarthubhq.com/).

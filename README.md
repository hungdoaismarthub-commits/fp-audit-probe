# fp-audit-probe — Open-Audit Browser Fingerprint & CDP Leak Probe

[![Benchmark Matrix](https://img.shields.io/badge/2026_Benchmark-102%2F102_PASS-22A2FF)](https://aismarthub.site/en/benchmark/antidetect-fingerprint-matrix/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)

Lightweight, 100% client-side verification probe for auditing browser fingerprint coherence, CDP `Runtime.enable` leaks, WebGPU vs WebGL hardware alignment, and Main Thread vs Web Worker parity.

- **Live Browser Tool (Zero Upload):** https://aismarthub.site/en/tools/stealth-and-cdp-leak-checker
- **2026 Antidetect Benchmark Matrix (JSON & CSV Dataset):** https://aismarthub.site/en/benchmark/antidetect-fingerprint-matrix/
- **Official Proof Suite (102/102 Technical & 15/15 Public Checkers):** https://aismarthub.site/en/browser/proof/
- **Anti-Detect & CDP Error Fix Guides:** https://aismarthub.site/en/fixes/

## What It Checks

1. `navigator.webdriver` native flag inspection
2. CDP `Runtime.enable` `console.debug` Error stack getter trap
3. WebGL `UNMASKED_RENDERER_WEBGL` vs WebGPU `GPUAdapterInfo` alignment
4. Main Thread vs Dedicated Web Worker parity (`userAgent`, `hardwareConcurrency`, IANA `timeZone`)

## Reference Benchmark Data & Multilingual Guides

Download the machine-readable 2026 benchmark dataset (CC-BY-4.0):
- HuggingFace Dataset Mirror: https://huggingface.co/datasets/AISMARTHUB/browser-architecture-benchmark-2026
- JSON: `https://aismarthub.site/benchmark/antidetect-benchmark-2026.json`
- CSV: `https://aismarthub.site/benchmark/antidetect-benchmark-2026.csv`
- English Architecture & TCO Deep-Dive: [docs/ARCHITECTURE_BENCHMARK_2026_EN.md](docs/ARCHITECTURE_BENCHMARK_2026_EN.md)
- 简体中文跨境防关联与免ADB群控技术文档: [docs/CN_CROSSBORDER_BENCHMARK_2026_ZH.md](docs/CN_CROSSBORDER_BENCHMARK_2026_ZH.md)
- White-Label OEM / Bulk Key API: [English](https://aismarthub.site/en/oem/) · [简体中文](https://aismarthub.site/zh/oem/) · [Tiếng Việt](https://aismarthub.site/oem/)

Maintained by [AI Smart Hub](https://aismarthub.site/).

# DexWavelet

**Wavelet-Domain Action Refinement for Dexterous Embodied Policies**

Lightweight wavelet modules on a flow-matching VLA action head: a low-band adapter restores the coarse arm trajectory, and a high-band corrector removes misaligned fine motion—without extra data or pretraining.

<p align="center">
  <img src="assets/figures/fig1_teaser.png" alt="DexWavelet teaser: arm errors across frequency bands and dual-band refinement" width="720" />
</p>

<p align="center"><em>Figure 1. Why flow-matching policies fail at dexterous manipulation, and how DexWavelet fixes it.</em></p>

| Resource | Link |
| --- | --- |
| Paper (arXiv) | https://arxiv.org/abs/2612.10186 |
| PDF | https://arxiv.org/pdf/2612.10186 |
| Project page | https://lurenjia384.github.io/DexWavelet/ |

## Status

> **Code will be released after the paper is accepted.**  
> This repository is the future home of the open-source implementation. Please ⭐ star / watch the repo to get notified.

Until then, the tree mainly contains the **project page** assets used by GitHub Pages. Training / inference code is not public yet.

## Open-source TODO

Planned release checklist (after acceptance):

- [ ] Clean training code for DexWavelet on StarVLA-GR00T-Qwen3
- [ ] Inference / evaluation scripts for RoboCasa GR1 Tabletop (24 tasks)
- [ ] Configs and hyperparameters matching the paper
- [ ] Checkpoints (or download links) for the reported multi-task policy
- [ ] Real-robot deployment notes (dual 7-DoF arms + 20-DoF hands)
- [ ] Environment / dependency install guide (`requirements` / `conda` / Docker if needed)
- [ ] Minimal demo: load policy → rollout one simulated task
- [ ] License file and contribution guidelines
- [ ] Move or separate the project-page static site from the code package layout

## Planned repository layout (after release)

```text
DexWavelet/
├── README.md
├── configs/          # training & eval configs
├── dexwavelet/       # low-band adapter + high-band corrector
├── scripts/          # train / eval / demo entrypoints
├── third_party/      # StarVLA / backbone hooks (as needed)
└── docs/             # setup, real-robot notes
```

Exact paths may change when the code is cleaned for release.

## Method (short)

- **Base policy:** StarVLA-GR00T-Qwen3 flow-matching action head  
- **Low band:** Haar approximation adapter for coarse trajectory  
- **High band:** learnable undecimated wavelet + per-scale temporal self-attention  
- **Cost:** ~5.0M params (~3% of the action head), no extra pretraining data  

<p align="center">
  <img src="assets/figures/fig_main_overview.png" alt="DexWavelet method overview" width="900" />
</p>

<p align="center"><em>Overview of DexWavelet: dual-band velocity refinement on a flow-matching VLA.</em></p>

## Citation

```bibtex
@article{yang2026dexwavelet,
  title   = {DexWavelet: Wavelet-Domain Action Refinement
             for Dexterous Embodied Policies},
  author  = {Changchuan Yang and Haoxuan Xu and Tianfu Li
             and Ziyu Jian and Yunfan Lou and Yutong Shen
             and Yaoyu Yang and Wenbo Chen and Guanzhong Tian},
  journal = {arXiv preprint arXiv:2612.10186},
  year    = {2026},
  url     = {https://arxiv.org/abs/2612.10186}
}
```

## Contact

For questions about the paper or the upcoming code release, please open a GitHub issue after the code is published, or contact the corresponding author listed in the paper.

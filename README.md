<div align="center">

# 💪 Exercises Dataset / 健身动作数据集

<p>
  <img src="videos/0025-EIeI8Vf.gif" width="120" alt="barbell bench press" />
  <img src="videos/0043-qXTaZnJ.gif" width="120" alt="barbell full squat" />
  <img src="videos/0032-ila4NZS.gif" width="120" alt="barbell deadlift" />
  <img src="videos/0652-lBDjFxJ.gif" width="120" alt="pull-up" />
  <img src="videos/0294-NbVPDMW.gif" width="120" alt="dumbbell biceps curl" />
  <img src="videos/0334-DsgkuIt.gif" width="120" alt="dumbbell lateral raise" />
</p>

**A comprehensive, ready-to-use fitness exercise dataset with 1,324 exercises — each with an animation GIF, 180×180 thumbnail image, category, body-part, equipment, target and muscle-group data, and step-by-step instructions in 10 languages.**

**一个全面、即用型的健身动作数据集，包含 1,324 个动作 — 每个动作都有动画 GIF、180×180 缩略图、分类、身体部位、器械、目标肌肉和肌肉群数据，以及 10 种语言的分步说明。**

[![Exercises](https://img.shields.io/badge/Exercises-1324-blue?style=flat-square)](data/exercises.json)
[![Animation GIFs](https://img.shields.io/badge/Animation%20GIFs-1324-brightgreen?style=flat-square)](videos/)
[![Thumbnails](https://img.shields.io/badge/Thumbnails-1324-orange?style=flat-square)](images/)
[![Languages](https://img.shields.io/badge/Languages-10-green?style=flat-square)](#-overview)
[![License](https://img.shields.io/badge/License-MIT%20%2B%20media%20terms-blue?style=flat-square)](LICENSE)

</div>

---

## 📖 About This Project / 关于本项目

> **🇬🇧 English:** This repository is a Chinese translation and extension of the original [Exercises Dataset](https://github.com/hasaneyldrm/exercises-dataset) by [hasaneyldrm](https://github.com/hasaneyldrm). Translated and extended by **Akiro**.

> **🇨🇳 中文：** 本仓库是 [hasaneyldrm](https://github.com/hasaneyldrm) 原版 [Exercises Dataset](https://github.com/hasaneyldrm/exercises-dataset) 的中文翻译和扩展版本。由 **Akiro** 翻译并扩展。

---

## 📦 Data Source / 数据来源

**This repository provides: / 本仓库提供：**

- 1,324 exercises with category, body-part, equipment, target and muscle-group data / 1,324 个动作，包含分类、身体部位、器械、目标肌肉和肌肉群数据
- an animation GIF + 180×180 thumbnail for every exercise (media © [Gym visual](https://gymvisual.com/)) / 每个动作都有动画 GIF + 180×180 缩略图（媒体版权归 [Gym visual](https://gymvisual.com/) 所有）
- step-by-step instructions in 10 languages / 10 种语言的分步说明
- the interactive browser (`index.html`) / 交互式浏览器（`index.html`）

### Supported Languages / 支持的语言

| Flag | Language | 语言 |
|------|----------|------|
| 🇬🇧 | English | 英语 |
| 🇪🇸 | Spanish | 西班牙语 |
| 🇮🇹 | Italian | 意大利语 |
| 🇹🇷 | Turkish | 土耳其语 |
| 🇷🇺 | Russian | 俄语 |
| 🇨🇳 | Chinese | 中文 |
| 🇮🇳 | Hindi | 印地语 |
| 🇵🇱 | Polish | 波兰语 |
| 🇰🇷 | Korean | 韩语 |
| 🇫🇷 | French | 法语 |

---

## 🔍 Overview / 概述

This dataset is a curated collection of **1,324 fitness exercises** for educational and research purposes. It covers a wide range of muscle groups, equipment types, and exercise categories — making it ideal for:

本数据集是为教育和研究目的而策划的 **1,324 个健身动作**集合。它涵盖了广泛的肌肉群、器械类型和动作类别，非常适合：

- Building fitness or workout planning applications / 构建健身或训练计划应用
- Machine learning projects involving exercise recognition / 涉及动作识别的机器学习项目
- Health and wellness research / 健康与 wellness 研究
- Educational demonstrations and prototypes / 教学演示和原型开发

---

## 🖥️ Interactive Browser / 交互式浏览器

This repository includes a ready-to-use HTML tool — no server required, just open in a browser.

本仓库包含一个即用型 HTML 工具 — 无需服务器，直接在浏览器中打开即可。

### `index.html` — Exercise Browser / 动作浏览器

A fully client-side exercise explorer with: / 一个完全客户端的动作浏览器，具有：

- Live search across all 1,324 exercises / 实时搜索所有 1,324 个动作
- Filter by category, equipment, and target muscle / 按分类、器械和目标肌肉筛选
- Infinite scroll grid / 无限滚动网格
- Click any card to see full details and instructions / 点击任意卡片查看完整详情和说明

---

## 📂 File Structure / 文件结构

```
exercises-dataset/
├── data/
│   ├── exercises.json        # Full dataset — 1,324 exercise records (JSON array)
│   │                         # 完整数据集 — 1,324 条动作记录（JSON 数组）
│   └── exercises.schema.json # JSON Schema describing every record
│                             # 描述每条记录的 JSON Schema
├── images/                  # 1,324 × 180×180 thumbnails (© Gym visual)
│                             # 1,324 个 180×180 缩略图（© Gym visual）
├── videos/                  # 1,324 × 180×180 animation GIFs (© Gym visual)
│                             # 1,324 个 180×180 动画 GIF（© Gym visual）
├── index.html               # Interactive exercise browser
│                             # 交互式动作浏览器
├── NOTICE.md                # Media attribution & license terms
│                             # 媒体归属和许可条款
├── LICENSE                  # MIT License
└── README.md
```

---

## 📊 Statistics / 统计数据

| Metric / 指标 | Count / 数量 |
|---|---|
| Total Exercises / 动作总数 | **1,324** |
| Instruction Languages / 说明语言数 | **10** |

### Exercises by Body Part / 按身体部位分类

| Body Part / 身体部位 | Count / 数量 |
|---|---|
| Upper Arms / 上臂 | 292 |
| Upper Legs / 上腿 | 227 |
| Back / 背部 | 203 |
| Waist / 腰部 | 169 |
| Chest / 胸部 | 163 |
| Shoulders / 肩部 | 143 |
| Lower Legs / 下腿 | 59 |
| Lower Arms / 下臂 | 37 |
| Cardio / 有氧 | 29 |
| Neck / 颈部 | 2 |

### Exercises by Equipment / 按器械分类

| Equipment / 器械 | Count / 数量 |
|---|---|
| Body Weight / 自重 | 325 |
| Dumbbell / 哑铃 | 294 |
| Cable / 绳索 | 157 |
| Barbell / 杠铃 | 154 |
| Leverage Machine / 杠杆器械 | 81 |
| Band / 弹力带 | 54 |
| Smith Machine / 史密斯机 | 48 |
| Kettlebell / 壶铃 | 41 |
| Weighted / 负重 | 36 |
| Stability Ball / 稳定球 | 28 |
| EZ Barbell / 曲杆杠铃 | 23 |
| Other / 其他 | 83 |

> **Note / 注意：** ~25% of exercises require no equipment at all — great for at-home workout applications.
> 约 25% 的动作不需要任何器械 — 非常适合家庭锻炼应用。

---

## 📄 License & Use / 许可证和使用

- **Code, tooling, dataset structure, and instruction text** are released under the [MIT License](LICENSE).
- **代码、工具、数据集结构和说明文本**采用 [MIT 许可证](LICENSE) 发布。

- **Exercise media (images & GIFs) is © [Gym visual](https://gymvisual.com/)** and redistributed here **with permission** — see [`NOTICE.md`](NOTICE.md).
- **动作媒体（图片和 GIF）版权归 [Gym visual](https://gymvisual.com/) 所有**，经授权在此重新分发 — 详见 [`NOTICE.md`](NOTICE.md)。

- This repository does **not** claim ownership of the underlying exercise content or media.
- 本仓库**不**主张对底层动作内容或媒体的所有权。

---

## 🌍 Translation & Attribution / 翻译和归属

### Original Project / 原项目

- **Author / 作者**: [hasaneyldrm](https://github.com/hasaneyldrm)
- **Repository / 仓库**: [hasaneyldrm/exercises-dataset](https://github.com/hasaneyldrm/exercises-dataset)
- **Original Languages / 原始语言**: English, Spanish, Italian, Turkish, Russian, Chinese (6 languages)
- **Original Languages / 原始语言**: 英语、西班牙语、意大利语、土耳其语、俄语、中文（6 种语言）

### This Translation / 本翻译版本

Translated and extended by **Akiro**.

由 **Akiro** 翻译并扩展。

**Added Languages / 新增语言：**
- 🇮🇳 Hindi / 印地语
- 🇵🇱 Polish / 波兰语
- 🇰🇷 Korean / 韩语
- 🇫🇷 French / 法语

**Total / 总计：10 languages / 10 种语言**

---

## 🙏 Credits / 致谢

- **Original Author / 原作者**: [hasaneyldrm](https://github.com/hasaneyldrm)
- **Translation / 翻译**: Akiro
- **Media / 媒体**: © [Gym visual](https://gymvisual.com/) — used with permission / 经授权使用

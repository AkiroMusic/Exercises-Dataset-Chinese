<div align="center">

# 💪 健身动作数据集

<p>
  <img src="videos/0025-EIeI8Vf.gif" width="120" alt="barbell bench press" />
  <img src="videos/0043-qXTaZnJ.gif" width="120" alt="barbell full squat" />
  <img src="videos/0032-ila4NZS.gif" width="120" alt="barbell deadlift" />
  <img src="videos/0652-lBDjFxJ.gif" width="120" alt="pull-up" />
  <img src="videos/0294-NbVPDMW.gif" width="120" alt="dumbbell biceps curl" />
  <img src="videos/0334-DsgkuIt.gif" width="120" alt="dumbbell lateral raise" />
</p>

**一个全面、即用型的健身动作数据集，包含 1,324 个动作 — 每个动作都有动画 GIF、180×180 缩略图、分类、身体部位、器械、目标肌肉和肌肉群数据，以及 10 种语言的分步说明。**

[![动作数](https://img.shields.io/badge/动作数-1324-blue?style=flat-square)](data/exercises.json)
[![动画GIF](https://img.shields.io/badge/动画GIF-1324-brightgreen?style=flat-square)](videos/)
[![缩略图](https://img.shields.io/badge/缩略图-1324-orange?style=flat-square)](images/)
[![语言](https://img.shields.io/badge/语言-10-green?style=flat-square)](#-概述)
[![许可证](https://img.shields.io/badge/许可证-MIT%20%2B%20媒体条款-blue?style=flat-square)](LICENSE)

</div>

---

## 📖 关于本项目

本仓库是 [hasaneyldrm](https://github.com/hasaneyldrm) 原版 [Exercises Dataset](https://github.com/hasaneyldrm/exercises-dataset) 的中文翻译和扩展版本。

**翻译者：Akiro**

> ⚠️ **声明：** 本翻译未经原作者授权。如有侵权，请联系删除或修改。

---

## 📦 数据来源

**本仓库提供：**

- 1,324 个健身动作，包含分类、身体部位、器械、目标肌肉和肌肉群数据
- 每个动作都有动画 GIF + 180×180 缩略图（媒体版权归 [Gym visual](https://gymvisual.com/) 所有）
- 10 种语言的分步说明
- 交互式浏览器（`index.html`）

### 支持的语言

| 语言 | 语言代码 |
|------|----------|
| 英语 | en |
| 西班牙语 | es |
| 意大利语 | it |
| 土耳其语 | tr |
| 俄语 | ru |
| 中文 | zh |
| 印地语 | hi |
| 波兰语 | pl |
| 韩语 | ko |
| 法语 | fr |

---

## 🔍 概述

本数据集是为教育和研究目的而策划的 **1,324 个健身动作**集合。它涵盖了广泛的肌肉群、器械类型和动作类别，非常适合：

- 构建健身或训练计划应用
- 涉及动作识别的机器学习项目
- 健康与 wellness 研究
- 教学演示和原型开发

---

## 🖥️ 交互式浏览器

本仓库包含一个即用型 HTML 工具 — 无需服务器，直接在浏览器中打开即可。

### `index.html` — 动作浏览器

一个完全客户端的动作浏览器，具有：

- 实时搜索所有 1,324 个动作
- 按分类、器械和目标肌肉筛选
- 无限滚动网格
- 点击任意卡片查看完整详情和说明

---

## 📂 文件结构

```
exercises-dataset/
├── data/
│   ├── exercises.json        # 完整数据集 — 1,324 条动作记录（JSON 数组）
│   └── exercises.schema.json # 描述每条记录的 JSON Schema
├── images/                  # 1,324 个 180×180 缩略图（© Gym visual）
├── videos/                  # 1,324 个 180×180 动画 GIF（© Gym visual）
├── index.html               # 交互式动作浏览器
├── NOTICE.md                # 媒体归属和许可条款
├── LICENSE                  # MIT 许可证
└── README.md
```

---

## 📊 统计数据

| 指标 | 数量 |
|---|---|
| 动作总数 | **1,324** |
| 说明语言数 | **10** |

### 按身体部位分类

| 身体部位 | 数量 |
|---|---|
| 上臂 | 292 |
| 上腿 | 227 |
| 背部 | 203 |
| 腰部 | 169 |
| 胸部 | 163 |
| 肩部 | 143 |
| 下腿 | 59 |
| 下臂 | 37 |
| 有氧 | 29 |
| 颈部 | 2 |

### 按器械分类

| 器械 | 数量 |
|---|---|
| 自重 | 325 |
| 哑铃 | 294 |
| 绳索 | 157 |
| 杠铃 | 154 |
| 杠杆器械 | 81 |
| 弹力带 | 54 |
| 史密斯机 | 48 |
| 壶铃 | 41 |
| 负重 | 36 |
| 稳定球 | 28 |
| 曲杆杠铃 | 23 |
| 其他 | 83 |

> **注意：** 约 25% 的动作不需要任何器械 — 非常适合家庭锻炼应用。

---

## 📄 许可证和使用

- **代码、工具、数据集结构和说明文本**采用 [MIT 许可证](LICENSE) 发布。
- **动作媒体（图片和 GIF）版权归 [Gym visual](https://gymvisual.com/) 所有**，经授权在此重新分发 — 详见 [`NOTICE.md`](NOTICE.md)。
- 本仓库**不**主张对底层动作内容或媒体的所有权。

---

## 🌍 翻译和归属

### 原项目

- **作者**: [hasaneyldrm](https://github.com/hasaneyldrm)
- **仓库**: [hasaneyldrm/exercises-dataset](https://github.com/hasaneyldrm/exercises-dataset)
- **原始语言**: 英语、西班牙语、意大利语、土耳其语、俄语、中文（6 种语言）

### 本翻译版本

由 **Akiro** 翻译并扩展。

**新增语言：**
- 印地语（hi）
- 波兰语（pl）
- 韩语（ko）
- 法语（fr）

**总计：10 种语言**

---

## 🙏 致谢

- **原作者**: [hasaneyldrm](https://github.com/hasaneyldrm)
- **翻译者**: Akiro
- **媒体**: © [Gym visual](https://gymvisual.com/) — 经授权使用

---
---

<div align="center">

# 💪 Exercises Dataset

<p>
  <img src="videos/0025-EIeI8Vf.gif" width="120" alt="barbell bench press" />
  <img src="videos/0043-qXTaZnJ.gif" width="120" alt="barbell full squat" />
  <img src="videos/0032-ila4NZS.gif" width="120" alt="barbell deadlift" />
  <img src="videos/0652-lBDjFxJ.gif" width="120" alt="pull-up" />
  <img src="videos/0294-NbVPDMW.gif" width="120" alt="dumbbell biceps curl" />
  <img src="videos/0334-DsgkuIt.gif" width="120" alt="dumbbell lateral raise" />
</p>

**A comprehensive, ready-to-use fitness exercise dataset with 1,324 exercises — each with an animation GIF, 180×180 thumbnail image, category, body-part, equipment, target and muscle-group data, and step-by-step instructions in 10 languages.**

[![Exercises](https://img.shields.io/badge/Exercises-1324-blue?style=flat-square)](data/exercises.json)
[![Animation GIFs](https://img.shields.io/badge/Animation%20GIFs-1324-brightgreen?style=flat-square)](videos/)
[![Thumbnails](https://img.shields.io/badge/Thumbnails-1324-orange?style=flat-square)](images/)
[![Languages](https://img.shields.io/badge/Languages-10-green?style=flat-square)](#-overview)
[![License](https://img.shields.io/badge/License-MIT%20%2B%20media%20terms-blue?style=flat-square)](LICENSE)

</div>

---

## 📖 About This Project

This repository is a Chinese translation and extension of the original [Exercises Dataset](https://github.com/hasaneyldrm/exercises-dataset) by [hasaneyldrm](https://github.com/hasaneyldrm).

**Translator: Akiro**

> ⚠️ **Notice:** This translation was not authorized by the original author. If there are any copyright issues, please contact for removal or modification.

---

## 📦 Data Source

**This repository provides:**

- 1,324 exercises with category, body-part, equipment, target and muscle-group data
- an animation GIF + 180×180 thumbnail for every exercise (media © [Gym visual](https://gymvisual.com/))
- step-by-step instructions in 10 languages
- the interactive browser (`index.html`)

### Supported Languages

| Language | Code |
|----------|------|
| English | en |
| Spanish | es |
| Italian | it |
| Turkish | tr |
| Russian | ru |
| Chinese | zh |
| Hindi | hi |
| Polish | pl |
| Korean | ko |
| French | fr |

---

## 📖 Overview

This dataset is a curated collection of **1,324 fitness exercises** for educational and research purposes. It covers a wide range of muscle groups, equipment types, and exercise categories — making it ideal for:

- Building fitness or workout planning applications
- Machine learning projects involving exercise recognition
- Health and wellness research
- Educational demonstrations and prototypes

---

## 🖥️ Interactive Browser

This repository includes a ready-to-use HTML tool — no server required, just open in a browser.

### `index.html` — Exercise Browser

A fully client-side exercise explorer with:

- Live search across all 1,324 exercises
- Filter by category, equipment, and target muscle
- Infinite scroll grid
- Click any card to see full details and instructions

---

## 📂 File Structure

```
exercises-dataset/
├── data/
│   ├── exercises.json        # Full dataset — 1,324 exercise records (JSON array)
│   └── exercises.schema.json # JSON Schema describing every record
├── images/                  # 1,324 × 180×180 thumbnails (© Gym visual)
├── videos/                  # 1,324 × 180×180 animation GIFs (© Gym visual)
├── index.html               # Interactive exercise browser
├── NOTICE.md                # Media attribution & license terms
├── LICENSE                  # MIT License
└── README.md
```

---

## 📊 Statistics

| Metric | Count |
|---|---|
| Total Exercises | **1,324** |
| Instruction Languages | **10** |

### Exercises by Body Part

| Body Part | Count |
|---|---|
| Upper Arms | 292 |
| Upper Legs | 227 |
| Back | 203 |
| Waist | 169 |
| Chest | 163 |
| Shoulders | 143 |
| Lower Legs | 59 |
| Lower Arms | 37 |
| Cardio | 29 |
| Neck | 2 |

### Exercises by Equipment

| Equipment | Count |
|---|---|
| Body Weight | 325 |
| Dumbbell | 294 |
| Cable | 157 |
| Barbell | 154 |
| Leverage Machine | 81 |
| Band | 54 |
| Smith Machine | 48 |
| Kettlebell | 41 |
| Weighted | 36 |
| Stability Ball | 28 |
| EZ Barbell | 23 |
| Other | 83 |

> **Note:** ~25% of exercises require no equipment at all — great for at-home workout applications.

---

## 📄 License & Use

- **Code, tooling, dataset structure, and instruction text** are released under the [MIT License](LICENSE).
- **Exercise media (images & GIFs) is © [Gym visual](https://gymvisual.com/)** and redistributed here **with permission** — see [`NOTICE.md`](NOTICE.md).
- This repository does **not** claim ownership of the underlying exercise content or media.

---

## 🌍 Translation & Attribution

### Original Project

- **Author**: [hasaneyldrm](https://github.com/hasaneyldrm)
- **Repository**: [hasaneyldrm/exercises-dataset](https://github.com/hasaneyldrm/exercises-dataset)
- **Original Languages**: English, Spanish, Italian, Turkish, Russian, Chinese (6 languages)

### This Translation

Translated and extended by **Akiro**.

**Added Languages:**
- Hindi (hi)
- Polish (pl)
- Korean (ko)
- French (fr)

**Total: 10 languages**

---

## 🙏 Credits

- **Original Author**: [hasaneyldrm](https://github.com/hasaneyldrm)
- **Translator**: Akiro
- **Media**: © [Gym visual](https://gymvisual.com/) — used with permission

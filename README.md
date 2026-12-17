# MIT 8.962 广义相对论（2020 春）中文讲义

[![Course](https://img.shields.io/badge/Course-MIT%208.962%20Spring%202020-A31F34)](https://ocw.mit.edu/courses/8-962-general-relativity-spring-2020/)
[![Instructor](https://img.shields.io/badge/Instructor-Prof.%20Scott%20A.%20Hughes-1f2937)](https://web.mit.edu/sahughes/www/8.962/SP2020/index.html)
[![License: CC BY-NC-SA 4.0](https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-0284c7)](https://creativecommons.org/licenses/by-nc-sa/4.0/)
[![KaTeX Checked](https://img.shields.io/badge/KaTeX%20Strict-2893%2F2893%20Passed-16a34a)](#质量校验与排版说明)

本仓库是麻省理工学院研究生核心课程 **MIT 8.962 General Relativity (Spring 2020)**（授课教师：**Prof. Scott A. Hughes**）的**非官方中文翻译与 LaTeX 重排整理版**。

课程原稿由 19 页排印版全学期课程导读、25 讲共 **243 页手写扫描讲义**以及 5 份官方补充讲义组成。本项目将全部内容转写为规范的 Markdown + 标准 LaTeX 公式（支持在 GitHub 上直接在线阅读），保留并重裁了全部 **47 幅手稿示意图**，对原稿中的少量笔误与隐含前提补充了 `译校注`，并提供了可直接阅读打印的 **190 页带书签中文合订本 PDF**。

---

## 快速获取 PDF

为保持 Git 仓库轻量，PDF 成品发布在 [**Releases (`v1.0.0`)**](https://github.com/AzurAqua/mit-8.962-general-relativity-zh/releases/tag/v1.0.0) 中，可直接一键下载：

- **全套合订本 PDF**（推荐）：`MIT-8.962-广义相对论-中文讲义合订本.pdf`（共 190 页，含学术封面、一页式可点击总目录与 38 条三级大纲书签）
- **单讲 PDF 压缩包**：`MIT-8.962-zh-single-pdfs-v1.0.0.zip`（包含全套 31 份独立分讲 PDF）

> 也可以直接点击下方目录中的 Markdown 链接在 GitHub 页面上在线阅读（所有行内与行间公式均采用标准 `$...$` / `$$...$$` 语法）。

---

## 课程目录（全 31 份已译完）

### 导读篇｜全学期课程总览

| 编号 | 主题 | 在线阅读（中文） | 官方英文原稿 |
|---|---|---|---|
| 00 | 课程导读（第 1–25 讲完整概要） | [00.md](zh/00.md) | [MIT OCW 课程概要](https://ocw.mit.edu/courses/8-962-general-relativity-spring-2020/pages/lecture-summaries/) · [教授版导读](https://web.mit.edu/sahughes/www/8.962/SP2020/lecture_guide.pdf) |

### 第一篇｜狭义相对论的几何基础与联络（第 01–05 讲）

| 编号 | 主题 | 在线阅读（中文） | 官方英文手稿 |
|---|---|---|---|
| 01 | 从几何观点看狭义相对论 | [01.md](zh/01.md) | [lec01.pdf](https://web.mit.edu/sahughes/www/8.962/SP2020/lec01.pdf) |
| 02 | 四矢量与张量 | [02.md](zh/02.md) | [lec02.pdf](https://web.mit.edu/sahughes/www/8.962/SP2020/lec02.pdf) |
| 03 | 张量缩并与对偶 | [03.md](zh/03.md) | [lec03.pdf](https://web.mit.edu/sahughes/www/8.962/SP2020/lec03.pdf) |
| 04 | 体积元与守恒律 | [04.md](zh/04.md) | [lec04.pdf](https://web.mit.edu/sahughes/www/8.962/SP2020/lec04.pdf) |
| 05 | 能动张量与克里斯托费尔符号 | [05.md](zh/05.md) | [lec05.pdf](https://web.mit.edu/sahughes/www/8.962/SP2020/lec05.pdf) |

### 第二篇｜弯曲时空、曲率与爱因斯坦场方程（第 06–13 讲）

| 编号 | 主题 | 在线阅读（中文） | 官方英文原稿 |
|---|---|---|---|
| 06 | 等效原理 | [06.md](zh/06.md) | [lec06.pdf](https://web.mit.edu/sahughes/www/8.962/SP2020/lec06.pdf) |
| 07 | 局域平直性与平行移动 | [07.md](zh/07.md) | [lec07.pdf](https://web.mit.edu/sahughes/www/8.962/SP2020/lec07.pdf) |
| 08 | 李导数与基林矢量 | [08.md](zh/08.md) | [lec08.pdf](https://web.mit.edu/sahughes/www/8.962/SP2020/lec08.pdf) |
| 09 | 测地线 | [09.md](zh/09.md) | [lec09.pdf](https://web.mit.edu/sahughes/www/8.962/SP2020/lec09.pdf) |
| 10 | 黎曼曲率 | [10.md](zh/10.md) | [lec10.pdf](https://web.mit.edu/sahughes/www/8.962/SP2020/lec10.pdf) |
| 11 | 里奇曲率与测地线偏离 | [11.md](zh/11.md) | [lec11.pdf](https://web.mit.edu/sahughes/www/8.962/SP2020/lec11.pdf) |
| 11a | 补遗：再谈测地线偏离 | [11a-geodesic-deviation.md](zh/补遗/11a-geodesic-deviation.md) | [geodesic_deviation.pdf](https://web.mit.edu/sahughes/www/8.962/SP2020/geodesic_deviation.pdf) |
| 12 | 爱因斯坦场方程 | [12.md](zh/12.md) | [lec12.pdf](https://web.mit.edu/sahughes/www/8.962/SP2020/lec12.pdf) |
| 13 | 变分推导 | [13.md](zh/13.md) | [lec13.pdf](https://web.mit.edu/sahughes/www/8.962/SP2020/lec13.pdf) |

### 第三篇｜线性化引力与引力辐射（第 14–17 讲）

| 编号 | 主题 | 在线阅读（中文） | 官方英文原稿 |
|---|---|---|---|
| 14 | 线性化引力的静态极限 | [14.md](zh/14.md) | [lec14.pdf](https://web.mit.edu/sahughes/www/8.962/SP2020/lec14.pdf) |
| 15 | 动态源 | [15.md](zh/15.md) | [lec15.pdf](https://web.mit.edu/sahughes/www/8.962/SP2020/lec15.pdf) |
| 16 | 引力辐射 | [16.md](zh/16.md) | [lec16.pdf](https://web.mit.edu/sahughes/www/8.962/SP2020/lec16.pdf) |
| 17 | 引力波的能量 | [17.md](zh/17.md) | [lec17.pdf](https://web.mit.edu/sahughes/www/8.962/SP2020/lec17.pdf) |
| 17a | 补遗：弯曲背景上的规范变换 | [17a-gauge-curved.md](zh/补遗/17a-gauge-curved.md) | [gauge_curved.pdf](https://web.mit.edu/sahughes/www/8.962/SP2020/gauge_curved.pdf) |

### 第四篇｜宇宙学、致密星与黑洞物理（第 18–25 讲）

| 编号 | 主题 | 在线阅读（中文） | 官方英文原稿 |
|---|---|---|---|
| 18 | 宇宙学模型 | [18.md](zh/18.md) | [lec18.pdf](https://web.mit.edu/sahughes/www/8.962/SP2020/lec18.pdf) |
| 18a | 补遗：在罗伯逊–沃克时空中读取远方的钟 | [18a-clock-in-RW.md](zh/补遗/18a-clock-in-RW.md) | [clock_in_RW.pdf](https://web.mit.edu/sahughes/www/8.962/SP2020/clock_in_RW.pdf) |
| 19 | 宇宙学观测 | [19.md](zh/19.md) | [lec19.pdf](https://web.mit.edu/sahughes/www/8.962/SP2020/lec19.pdf) |
| 20 | 球对称致密源 | [20.md](zh/20.md) | [lec20.pdf](https://web.mit.edu/sahughes/www/8.962/SP2020/lec20.pdf) |
| 21 | 恒星结构与最大质量 | [21.md](zh/21.md) | [lec21.pdf](https://web.mit.edu/sahughes/www/8.962/SP2020/lec21.pdf) |
| 21a | 补遗：将热力学第一定律用于多方模型 | [21a-first-law-polytrope.md](zh/补遗/21a-first-law-polytrope.md) | [first_law_polytrope.pdf](https://web.mit.edu/sahughes/www/8.962/SP2020/first_law_polytrope.pdf) |
| 22 | 黑洞 | [22.md](zh/22.md) | [lec22.pdf](https://web.mit.edu/sahughes/www/8.962/SP2020/lec22.pdf) |
| 22a | 补遗：光在史瓦西时空中的传播 | [22a-schwarzschild-light.md](zh/补遗/22a-schwarzschild-light.md) | [schwarzschild_light.pdf](https://web.mit.edu/sahughes/www/8.962/SP2020/schwarzschild_light.pdf) |
| 23 | 黑洞轨道 | [23.md](zh/23.md) | [lec23.pdf](https://web.mit.edu/sahughes/www/8.962/SP2020/lec23.pdf) |
| 24 | 后牛顿展开与黑洞微扰 | [24.md](zh/24.md) | [lec24.pdf](https://web.mit.edu/sahughes/www/8.962/SP2020/lec24.pdf) |
| 25 | 数值相对论 | [25.md](zh/25.md) | [lec25.pdf](https://web.mit.edu/sahughes/www/8.962/SP2020/lec25.pdf) |

---

## 配套学习资料

- **官方视频录像**：[MIT OpenCourseWare YouTube 完整播放列表](https://www.youtube.com/playlist?list=PLUl4u3cNGP629n_3fX7HmKKgin_rqGzbx)
- **课程推荐教材与中文版调研**：[recommended-textbooks.md](recommended-textbooks.md)（汇总了 Syllabus 所列 1 本必读主教材与 6 本补充参考书的中译本及电子书出版情况，仅含公开书目信息，不含任何盗版书籍文件）

---

## 质量校验与排版说明

- **符号与约定统一**：全套译文沿用课程度规号差 $(-,+,+,+)$ 与自然单位制 $c=1$；统一使用 UTF-8（LF 换行）及标准 `$...$` / `$$...$$` 数学定界符。
- **公式核验**：全部 31 份讲义共 **2,893 处数学表达式**均通过 KaTeX 严格模式（`strict: "error"`）语法校验；其中 `00`–`05` 讲（73 页）额外经过独立逐页视觉复核。
- **译校注**：凡原手稿或导读中出现明显代数笔误、指标漏写、页眉编号顺延（自第 20 讲起手稿页眉比实际讲次大 1）或教学简化前提，均以 `> 译校注：` 形式标注，既忠实原稿又方便自学者避坑。
- **手稿插图**：从原始手稿页面裁剪保留 47 幅关键几何与物理示意图（存于 `zh/assets/`）。

---

## 仓库结构与本地构建工具

```text
.
├── README.md                  # 项目总览与在线阅读目录
├── LICENSE                    # 许可与署名说明（CC BY-NC-SA 4.0）
├── recommended-textbooks.md   # 课程推荐教材及中文版调研
├── zh/
│   ├── 00.md ~ 25.md          # 课程导读与 25 讲中文讲义
│   ├── 补遗/                  # 5 份官方补充讲义中文版
│   └── assets/                # 47 幅手稿插图
└── tools/                     # 可复用的校验与 PDF 排版脚本
    ├── check_katex.mjs        # KaTeX 严格模式公式批量校验
    ├── md_to_pdf.mjs          # Markdown -> 学术排版 PDF（KaTeX + Chrome Headless）
    ├── merge_book.py          # 合并单讲 PDF 生成带封面、可点击目录与书签的合订本
    └── render_pdf.py          # PDF 转高分辨率 PNG 辅助脚本
```

如需在本地重新校验公式或生成 PDF（需本机具备 Node.js、Chrome/Edge 及 Python + PyMuPDF）：

```bash
# 1. 安装本地 KaTeX 依赖
cd tools/katex && npm install && cd ../..

# 2. 校验全部 Markdown 数学公式（KaTeX 严格模式）
node tools/check_katex.mjs zh/*.md zh/补遗/*.md

# 3. 将单讲 Markdown 转为 PDF（输出至 zh/pdf/）
node tools/md_to_pdf.mjs zh/03.md

# 4. 合并全部单讲 PDF 为带封面与书签的合订本（需安装 PyMuPDF）
python tools/merge_book.py
```

---

## 版权与许可声明（Copyright & License）

1. **原课程版权与署名**：本仓库所翻译整理的全部讲义内容源自麻省理工学院开放式课程 [**MIT 8.962 General Relativity (Spring 2020)**](https://ocw.mit.edu/courses/8-962-general-relativity-spring-2020/)，原作者为 **Prof. Scott A. Hughes**（MIT 物理系），原始课程资料发布于 [MIT OpenCourseWare](https://ocw.mit.edu/) 及教授课程存档页 [SP2020](https://web.mit.edu/sahughes/www/8.962/SP2020/index.html)。
2. **衍生作品许可**：依据 MIT OpenCourseWare 原始许可协议，本仓库中的所有中文翻译讲义、摘录插图及排版 PDF 均遵循 [**Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0)**](https://creativecommons.org/licenses/by-nc-sa/4.0/) 协议开源共享——**仅供学习与非商业用途**，转载或二次改编须保留原作者与本项目的署名并以相同协议共享。
3. **非官方声明**：本项目为面向中文学习者的民间公益翻译与重排整理（使用 AI 辅助转写并经校对），**不代表 MIT 或 Scott A. Hughes 教授本人立场**；本仓库未托管任何原始英文 PDF 文件（均直接链接至 MIT 官方页面）。如发现翻译或公式错漏，欢迎提交 Issue / PR 共同完善；若原著作权方对任何内容的公开展示有异议，请联系仓库维护者，我们将第一时间配合处理。

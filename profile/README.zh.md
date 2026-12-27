<div align="center">

# Project Miorin

*Compression is Comprehension.*

用 [DSH Atlas（模块化改良计划）](https://github.com/miorin-chan/dsh-atlas/blob/main/README.zh.md) 发现和配置 **DeepSeek Harness** 独立插件。

[English](https://github.com/miorin-chan) · **简体中文**

</div>

## 快速开始

在 **插件 → 添加插件** 输入 [`@miorin/dsh-atlas`](https://www.npmjs.com/package/@miorin/dsh-atlas)，
一次装好「万物」和「配置」。

- 打开[**插件 → 万物**](https://github.com/miorin-chan/dsh-atlas-universe/blob/main/README.zh.md)，
  按用途找插件，或在地图上点想改动的位置。选好后按需安装，还可以检查兼容的更新。
- 打开[**设置 → 模块化改良计划**](https://github.com/miorin-chan/dsh-atlas-profile/blob/main/README.zh.md)，
  选择预设、调整偏好，核对改动后再应用。

如果还装着旧版 Atlas 总管理卡，或单独装过「万物」「配置」，请先卸载它们再换用总集。
已经在用的独立功能插件可以保留。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/.github/main/profile/assets/atlas-dark.png">
  <img width="800" alt="万物页面展示 DSH 地图、找回会话等路线和可安装的插件" src="https://raw.githubusercontent.com/miorin-chan/.github/main/profile/assets/atlas-light.png">
</picture>

## 工作台

### 版本工作台 · [`dsh-repo-atelier`](https://github.com/miorin-chan/dsh-repo-atelier)

同时支持 **Git 与 Jujutsu** 的三栏版本工作台，带泳道提交图与行内差异（[`@miorin/repo-atelier`](https://github.com/miorin-chan/repo-atelier)，**脉络**）。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-repo-atelier/main/docs/assets/screenshots/main-dark.png">
  <img width="800" alt="版本工作台展示 Git 提交拓扑图与行内差异" src="https://raw.githubusercontent.com/miorin-chan/dsh-repo-atelier/main/docs/assets/screenshots/main-light.png">
</picture>

### 共鸣模式 · [`dsh-resonance`](https://github.com/miorin-chan/dsh-resonance)

与模型共读 PDF、Markdown 与图片的共享空间画布，支持不可变批注卡（[`@miorin/resonance`](https://github.com/miorin-chan/resonance)，**脉络**，默认关闭）。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-resonance/main/docs/assets/screenshots/main-dark.png">
  <img width="754" alt="共鸣画布中选中的两张批注卡片与呼唤模型操作" src="https://raw.githubusercontent.com/miorin-chan/dsh-resonance/main/docs/assets/screenshots/main-light.png">
</picture>

## 对话与便笺

### 下一步建议 · [`dsh-next-actions`](https://github.com/miorin-chan/dsh-next-actions)

每轮回复下方给出具体后续按钮；点击只填入草稿，绝不自动发送（**会话**）。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-next-actions/main/assets/screen-card-zh-dark.svg">
  <img width="720" alt="对话回复下方的下一步建议按钮" src="https://raw.githubusercontent.com/miorin-chan/dsh-next-actions/main/assets/screen-card-zh.svg">
</picture>

### 私人结语 · [`dsh-session-caesura`](https://github.com/miorin-chan/dsh-session-caesura)

回合后按住 `⌘` / `Ctrl` 记一条休止符 `𝄽` 私人结语，不触发新模型调用（**会话**）。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-session-caesura/main/docs/assets/screenshots/main-dark.png">
  <img width="630" alt="对话末尾已保存的结语笔记卡片与常驻休止符按钮" src="https://raw.githubusercontent.com/miorin-chan/dsh-session-caesura/main/docs/assets/screenshots/main-light.png">
</picture>

### 边记部 · [`dsh-sideby-note`](https://github.com/miorin-chan/dsh-sideby-note)

轻量工作区便笺，支持附件、全局视图与一键填入草稿（**脉络**）。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-sideby-note/main/docs/assets/screenshots/main-dark.png">
  <img width="496" alt="边记部面板展开待续与归档便笺" src="https://raw.githubusercontent.com/miorin-chan/dsh-sideby-note/main/docs/assets/screenshots/main-light.png">
</picture>

## 侧栏与快捷浮窗

<table>
<tr>
<td width="50%" valign="top">

**中控台**（**列表**）

跨会话审批、提问、服务提案与后台任务收在一处，原地处理。

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/.github/main/profile/assets/activity-hub-dark.png">
<img width="226" alt="侧栏中控台平铺显示待审批、待回答、服务提案与后台任务" src="https://raw.githubusercontent.com/miorin-chan/.github/main/profile/assets/activity-hub-light.png">
</picture>
</p>

</td>
<td width="50%" valign="top">

**浮鲸传信**（**列表**，按需开启）

待处理请求化作破水浮鲸，悬停看摘要、轻点原地审阅。

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/.github/main/profile/assets/whale-post-dark.png">
<img width="198" alt="大肥鱼破水探头，悬停气泡显示待处理请求摘要" src="https://raw.githubusercontent.com/miorin-chan/.github/main/profile/assets/whale-post-light.png">
</picture>
</p>

</td>
</tr>
</table>

<table>
<tr>
<td width="50%" valign="top">

**工作区文件** · [`dsh-preview-file-navigation`](https://github.com/miorin-chan/dsh-preview-file-navigation)（**工作区**）

侧栏本轮读写文件树，空心/实心圆标状态，支持内置预览与搜索。

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-preview-file-navigation/main/docs/assets/screenshots/turn-files-dark.png">
<img width="224" alt="左侧栏工作区文件面板显示本轮只读与修改过的文件" src="https://raw.githubusercontent.com/miorin-chan/dsh-preview-file-navigation/main/docs/assets/screenshots/turn-files-light.png">
</picture>
</p>

</td>
<td width="50%" valign="top">

**模型预设** · [`dsh-model-presets`](https://github.com/miorin-chan/dsh-model-presets)（**会话**）

将提供方、模型与思考等级存为预设，在菜单里拖动滑块切换。

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-model-presets/main/docs/assets/screenshots/main-dark.png">
<img width="218" alt="模型菜单中的三档预设滑块" src="https://raw.githubusercontent.com/miorin-chan/dsh-model-presets/main/docs/assets/screenshots/main-light.png">
</picture>
</p>

</td>
</tr>
</table>

<table>
<tr>
<td width="50%" valign="top">

**本地语音**（**语音**）

主机本地 **Qwen3-ASR** 转写（MLX / sherpa-onnx，不上传录音）配术语表口述整理。

</td>
<td width="50%" valign="top">

**更多细节**（**会话** / **外观**）

消息翻译、对话回退、标题历史、Agent 预设、事件提示音、会话引用与峰谷时钟。

</td>
</tr>
</table>

## 九个 Atlas 主题

下面按九个主题列出常用插件。旧主题包已退役，各项功能都可以单独安装，也可以在
[DSH Atlas](https://github.com/miorin-chan/dsh-atlas/blob/main/README.zh.md) 中按需查找。

| 主题 | 核心功能 |
| --- | --- |
| **工作区** | [`dsh-workspace-switcher`](https://github.com/miorin-chan/dsh-workspace-switcher)、[`dsh-preview-file-navigation`](https://github.com/miorin-chan/dsh-preview-file-navigation)、标题标签、默认预设、归档留原处 |
| **会话** | [`dsh-next-actions`](https://github.com/miorin-chan/dsh-next-actions)、[`dsh-session-caesura`](https://github.com/miorin-chan/dsh-session-caesura)、[`dsh-model-presets`](https://github.com/miorin-chan/dsh-model-presets)、提示音、回退、翻译 |
| **列表** | [`dsh-session-list-toggle`](https://github.com/miorin-chan/dsh-session-list-toggle)、[`dsh-session-draft`](https://github.com/miorin-chan/dsh-session-draft)、[`dsh-watched-sessions`](https://github.com/miorin-chan/dsh-watched-sessions)、中控台、浮鲸传信（按需开启） |
| **脉络** | [`dsh-repo-atelier`](https://github.com/miorin-chan/dsh-repo-atelier)、[`dsh-sideby-note`](https://github.com/miorin-chan/dsh-sideby-note)、默认关闭的 [`dsh-resonance`](https://github.com/miorin-chan/dsh-resonance) 共鸣画布 |
| **外观** | [`dsh-claudelike-ui`](https://github.com/miorin-chan/dsh-claudelike-ui)、侧栏微调、[`dsh-peak-clock`](https://github.com/miorin-chan/dsh-peak-clock)、简洁右键菜单 |
| **插件** | [`dsh-plugin-search`](https://github.com/miorin-chan/dsh-plugin-search)、[`dsh-plugin-tab-order`](https://github.com/miorin-chan/dsh-plugin-tab-order)、快捷键、本地插件筛选、更新安全审计 |
| **移动端** | [`dsh-swipe-back`](https://github.com/miorin-chan/dsh-swipe-back)、iOS 顶部留白、点按聚焦输入框 |
| **运行时** | 默认关闭的 [`dsh-byo-service-hosts`](https://github.com/miorin-chan/dsh-byo-service-hosts) 与 [`dsh-acp-agents`](https://github.com/miorin-chan/dsh-acp-agents) |
| **语音** | 本地 [`dsh-qwen3-asr`](https://github.com/miorin-chan/dsh-qwen3-asr) 听写（默认关闭）、[`dsh-dictation-refine`](https://github.com/miorin-chan/dsh-dictation-refine)、草稿术语校对 |

---

**开发 DSH 插件？** MIT 开源基础组件：
[`dsh-plugin-knobs-ui`](https://github.com/miorin-chan/dsh-plugin-knobs-ui) ·
`dsh-interaction-ui` ·
[`dsh-voice-dictation`](https://github.com/miorin-chan/dsh-voice-dictation) ·
[`dsh-sidebar-anchors`](https://github.com/miorin-chan/dsh-sidebar-anchors) ·
[`dsh-header-badge`](https://github.com/miorin-chan/dsh-header-badge) ·
[`repo-atelier`](https://github.com/miorin-chan/repo-atelier) ·
[`resonance`](https://github.com/miorin-chan/resonance)

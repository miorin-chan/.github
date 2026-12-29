<div align="center">

# Project: Miorin

*Modular, Incremental, Accumulative*

面向 **DeepSeek Harness (DSH)** 的独立插件与开源界面基座，
通过 [DSH Atlas（模块化改良计划）](https://github.com/miorin-chan/dsh-atlas/blob/main/README.zh.md) 统一发现与配置。

[English](https://github.com/miorin-chan) · **简体中文**

</div>

## 快速开始

在 **插件 → 添加插件** 输入 [`@miorin/dsh-atlas`](https://www.npmjs.com/package/@miorin/dsh-atlas)，
一次装好「万物」和「配置」；每项独立插件的实际启停仍由 DSH 原生开关决定。

- [**插件 → 万物**](https://github.com/miorin-chan/dsh-atlas-universe/blob/main/README.zh.md)：
  在 DSH 地图上点选区域或按九个用途筛选，离线浏览近 70 个独立插件、原位展开设置并检查兼容更新。
- [**设置 → 模块化改良计划**](https://github.com/miorin-chan/dsh-atlas-profile/blob/main/README.zh.md)：
  跟着六步导览或组合 13 项任务预设，核对改动后再应用；
  会改变常用操作（「须知」）或仍在试验（「实验性」）的功能单独留出，等你明确勾选。

如果还装着旧版 Atlas 总管理卡，或单独装过「万物」「配置」，请先卸载它们再换用总集；
已经在用的独立功能插件可以保留。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/.github/main/profile/assets/atlas-dark.png">
  <img width="800" alt="万物模块化改良计划展示 DSH 地图、任务路线和可安装的插件" src="https://raw.githubusercontent.com/miorin-chan/.github/main/profile/assets/atlas-light.png">
</picture>

## 工作区与改动脉络

### 版本工作台 · [`dsh-repo-atelier`](https://github.com/miorin-chan/dsh-repo-atelier)

同时支持 **Git 与 Jujutsu** 的三栏版本工作台，在右侧栏或全宽工作区标签里查看仓库与工作树、
泳道提交图与行内差异，由 [`@miorin/repo-atelier`](https://github.com/miorin-chan/repo-atelier) 驱动。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-repo-atelier/main/docs/assets/screenshots/main-dark.png">
  <img width="800" alt="版本工作台展示 Git 提交拓扑图与行内差异" src="https://raw.githubusercontent.com/miorin-chan/dsh-repo-atelier/main/docs/assets/screenshots/main-light.png">
</picture>

### 工作区文件 · [`dsh-preview-file-navigation`](https://github.com/miorin-chan/dsh-preview-file-navigation)

在左侧栏会话列表下方按「本轮文件（`○` 只读、`●` 已改）→ 全部文件 → 收起」三态切换，
支持路径实时搜索与内置预览。
配合 [`dsh-mermaid-render`](https://github.com/miorin-chan/dsh-mermaid-render)（Mermaid 渲染服务）
在对话和文件中渲染图表，配合 [`dsh-iceberg`](https://github.com/miorin-chan/dsh-iceberg)（冰山一角）
按语言查看代码行数。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-preview-file-navigation/main/docs/assets/screenshots/turn-files-dark.png">
  <img width="224" alt="左侧栏工作区文件面板显示本轮只读与修改过的文件" src="https://raw.githubusercontent.com/miorin-chan/dsh-preview-file-navigation/main/docs/assets/screenshots/turn-files-light.png">
</picture>

## 归档回看与随手记

### 查看归档会话 · [`dsh-archived-session-viewer`](https://github.com/miorin-chan/dsh-archived-session-viewer)

在只读视图中直接翻阅已归档的对话，无需取消归档放回活跃列表。
需要延续上文时，用 [`dsh-session-distill`](https://github.com/miorin-chan/dsh-session-distill)（会话提炼）
把长会话浓缩成新对话，或用 [`dsh-session-mention`](https://github.com/miorin-chan/dsh-session-mention)
（引用到新对话）把旧会话带入新提问。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-archived-session-viewer/main/docs/assets/screenshots/main-dark.png">
  <img width="800" alt="在只读视图中打开已归档的对话而无需取消归档" src="https://raw.githubusercontent.com/miorin-chan/dsh-archived-session-viewer/main/docs/assets/screenshots/main-light.png">
</picture>

### 边记部 · [`dsh-sideby-note`](https://github.com/miorin-chan/dsh-sideby-note)

放在对话旁的轻量工作区便笺，支持附件、工作区与全局视图切换，以及一键填入输入框草稿。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-sideby-note/main/docs/assets/screenshots/main-dark.png">
  <img width="496" alt="边记部面板展开待续与归档便笺" src="https://raw.githubusercontent.com/miorin-chan/dsh-sideby-note/main/docs/assets/screenshots/main-light.png">
</picture>

## 对话节奏与模型切换

### 下一步建议 · [`dsh-next-actions`](https://github.com/miorin-chan/dsh-next-actions)

每轮回复下方给出两三条具体后续按钮；点击只填入草稿，绝不自动发送。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-next-actions/main/assets/screen-card-zh-dark.svg">
  <img width="720" alt="对话回复下方的下一步建议按钮" src="https://raw.githubusercontent.com/miorin-chan/dsh-next-actions/main/assets/screen-card-zh.svg">
</picture>

### 休止符 · [`dsh-session-caesura`](https://github.com/miorin-chan/dsh-session-caesura)

回合结束后按住 `⌘` / `Ctrl`，在对话末尾保存一条休止符 `𝄽` 私人结语，不触发新的模型调用。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-session-caesura/main/docs/assets/screenshots/main-dark.png">
  <img width="630" alt="对话末尾已保存的结语笔记卡片与常驻休止符按钮" src="https://raw.githubusercontent.com/miorin-chan/dsh-session-caesura/main/docs/assets/screenshots/main-light.png">
</picture>

### 模型预设 · [`dsh-model-presets`](https://github.com/miorin-chan/dsh-model-presets)

把提供方、模型与思考等级存成预设，在模型菜单里一键切换或拖动三档滑块。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-model-presets/main/docs/assets/screenshots/main-dark.png">
  <img width="218" alt="模型菜单中的三档预设滑块" src="https://raw.githubusercontent.com/miorin-chan/dsh-model-presets/main/docs/assets/screenshots/main-light.png">
</picture>

## 跨会话待办与本机语音

### 侧栏中控台与浮鲸传信 · [`dsh-activity-hub`](https://github.com/miorin-chan/dsh-activity-hub) · [`dsh-whale-post`](https://github.com/miorin-chan/dsh-whale-post)

**侧栏中控台**把各会话的待审批、待回答、计划审阅、服务启动提案与后台任务收在侧栏一处，原地处理。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-activity-hub/main/docs/assets/screenshots/main-dark.png">
  <img width="226" alt="侧栏中控台平铺显示待审批、待回答、服务提案与后台任务" src="https://raw.githubusercontent.com/miorin-chan/dsh-activity-hub/main/docs/assets/screenshots/main-light.png">
</picture>

伴生插件**浮鲸传信**把这些等待请求化作水面探头的大肥鱼：悬停看摘要气泡，轻点原地打开同一套审阅面板。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-whale-post/main/docs/assets/screenshots/main-dark.png">
  <img width="198" alt="大肥鱼破水探头，悬停气泡显示待处理请求摘要" src="https://raw.githubusercontent.com/miorin-chan/dsh-whale-post/main/docs/assets/screenshots/main-light.png">
</picture>

### 本机语音输入与口述润色

**语音输入（Qwen3-ASR）**（[`dsh-qwen3-asr`](https://github.com/miorin-chan/dsh-qwen3-asr)）在 DSH
主机本地运行 Qwen3-ASR（Apple Silicon 走 MLX，其他平台走 sherpa-onnx CPU），录音不上传云端；
**桌面输入**（[`dsh-desktop-input`](https://github.com/miorin-chan/dsh-desktop-input)）将听写送入系统级应用，
**口述润色**（[`dsh-dictation-refine`](https://github.com/miorin-chan/dsh-dictation-refine)）负责整理口述文本，
**草稿术语校对**（[`dsh-draft-glossary`](https://github.com/miorin-chan/dsh-draft-glossary)）用于校对专业术语。

## 按九个用途浏览

**万物**与**配置**按九个共用用途整理近 70 个独立插件；每个 `@miorin/dsh-*` 包都可以单独安装使用。

| 用途 | 插件 |
| --- | --- |
| **会话整理** | [`dsh-session-list-toggle`](https://github.com/miorin-chan/dsh-session-list-toggle)、[`dsh-watched-sessions`](https://github.com/miorin-chan/dsh-watched-sessions)、[`dsh-archived-session-viewer`](https://github.com/miorin-chan/dsh-archived-session-viewer)、[`dsh-session-title-history`](https://github.com/miorin-chan/dsh-session-title-history)、[`dsh-session-caesura`](https://github.com/miorin-chan/dsh-session-caesura)、[`dsh-session-distill`](https://github.com/miorin-chan/dsh-session-distill)、[`dsh-session-rewind`](https://github.com/miorin-chan/dsh-session-rewind)、[`dsh-session-draft`](https://github.com/miorin-chan/dsh-session-draft)、[`dsh-session-unread`](https://github.com/miorin-chan/dsh-session-unread) |
| **输入与写作** | [`dsh-next-actions`](https://github.com/miorin-chan/dsh-next-actions)、[`dsh-quick-phrases`](https://github.com/miorin-chan/dsh-quick-phrases)、[`dsh-session-mention`](https://github.com/miorin-chan/dsh-session-mention)、[`dsh-message-translate`](https://github.com/miorin-chan/dsh-message-translate)、[`dsh-composer-queue-indicator`](https://github.com/miorin-chan/dsh-composer-queue-indicator)、[`dsh-composer-scroll-contain`](https://github.com/miorin-chan/dsh-composer-scroll-contain) |
| **语音与文字处理** | [`dsh-qwen3-asr`](https://github.com/miorin-chan/dsh-qwen3-asr)、[`dsh-dictation-refine`](https://github.com/miorin-chan/dsh-dictation-refine)、[`dsh-draft-glossary`](https://github.com/miorin-chan/dsh-draft-glossary)、[`dsh-desktop-input`](https://github.com/miorin-chan/dsh-desktop-input) |
| **工作区与文件** | [`dsh-repo-atelier`](https://github.com/miorin-chan/dsh-repo-atelier)、[`dsh-preview-file-navigation`](https://github.com/miorin-chan/dsh-preview-file-navigation)、[`dsh-workspace-switcher`](https://github.com/miorin-chan/dsh-workspace-switcher)、[`dsh-sideby-note`](https://github.com/miorin-chan/dsh-sideby-note)、[`dsh-mermaid-render`](https://github.com/miorin-chan/dsh-mermaid-render)、[`dsh-iceberg`](https://github.com/miorin-chan/dsh-iceberg)、[`dsh-workspace-after-archive`](https://github.com/miorin-chan/dsh-workspace-after-archive) |
| **动态与提醒** | [`dsh-activity-hub`](https://github.com/miorin-chan/dsh-activity-hub)、[`dsh-whale-post`](https://github.com/miorin-chan/dsh-whale-post)、[`dsh-session-sounds`](https://github.com/miorin-chan/dsh-session-sounds)、[`dsh-collapsed-sidebar-status`](https://github.com/miorin-chan/dsh-collapsed-sidebar-status)、[`dsh-peak-clock`](https://github.com/miorin-chan/dsh-peak-clock) |
| **布局与外观** | [`dsh-claudelike-ui`](https://github.com/miorin-chan/dsh-claudelike-ui)、[`dsh-aggressive-sidebar`](https://github.com/miorin-chan/dsh-aggressive-sidebar)、[`dsh-subtle-sidebar`](https://github.com/miorin-chan/dsh-subtle-sidebar)、[`dsh-compact-topbar`](https://github.com/miorin-chan/dsh-compact-topbar)、[`dsh-reduce-motion`](https://github.com/miorin-chan/dsh-reduce-motion) |
| **快捷键与触控** | [`dsh-mobile-full-sidebar`](https://github.com/miorin-chan/dsh-mobile-full-sidebar)、[`dsh-mobile-swipe-back`](https://github.com/miorin-chan/dsh-mobile-swipe-back)、[`dsh-ios-top-clearance`](https://github.com/miorin-chan/dsh-ios-top-clearance)、[`dsh-mobile-composer-collapse`](https://github.com/miorin-chan/dsh-mobile-composer-collapse)、[`dsh-mobile-composer-focus`](https://github.com/miorin-chan/dsh-mobile-composer-focus)、[`dsh-quiet-context-menu`](https://github.com/miorin-chan/dsh-quiet-context-menu) |
| **模型与智能体** | [`dsh-model-presets`](https://github.com/miorin-chan/dsh-model-presets)、[`dsh-agent-preset-switch`](https://github.com/miorin-chan/dsh-agent-preset-switch)、[`dsh-workspace-default-preset`](https://github.com/miorin-chan/dsh-workspace-default-preset)、[`dsh-acp-agents`](https://github.com/miorin-chan/dsh-acp-agents)、[`dsh-byo-service-hosts`](https://github.com/miorin-chan/dsh-byo-service-hosts) |
| **插件管理** | [`dsh-atlas-universe`](https://github.com/miorin-chan/dsh-atlas-universe)、[`dsh-atlas-profile`](https://github.com/miorin-chan/dsh-atlas-profile)、[`dsh-plugin-search`](https://github.com/miorin-chan/dsh-plugin-search)、[`dsh-plugin-tab-order`](https://github.com/miorin-chan/dsh-plugin-tab-order)、[`dsh-plugin-entry`](https://github.com/miorin-chan/dsh-plugin-entry)、[`dsh-plugin-security-audit`](https://github.com/miorin-chan/dsh-plugin-security-audit)、[`dsh-atlas-dev`](https://github.com/miorin-chan/dsh-atlas-dev) |

## 开源基础组件

随插件一并开源的 MIT 许可 `@miorin/*` npm 基础包：

- **界面与工作台组件：** [`repo-atelier`](https://github.com/miorin-chan/repo-atelier) ·
  [`dsh-plugin-knobs-ui`](https://github.com/miorin-chan/dsh-plugin-knobs-ui) ·
  [`dsh-interaction-ui`](https://github.com/miorin-chan/dsh-interaction-ui) ·
  [`dsh-client-micro-ui`](https://github.com/miorin-chan/dsh-client-micro-ui) ·
  [`dsh-global-overlay`](https://github.com/miorin-chan/dsh-global-overlay) ·
  [`dsh-readonly-conversation`](https://github.com/miorin-chan/dsh-readonly-conversation) ·
  [`dsh-session-list`](https://github.com/miorin-chan/dsh-session-list) ·
  [`dsh-sidebar-anchors`](https://github.com/miorin-chan/dsh-sidebar-anchors) ·
  [`dsh-header-badge`](https://github.com/miorin-chan/dsh-header-badge)
- **宿主协议与语音文本：** [`workspace-repositories`](https://github.com/miorin-chan/workspace-repositories) ·
  [`dsh-activity-bus`](https://github.com/miorin-chan/dsh-activity-bus) ·
  [`dsh-http-bridge`](https://github.com/miorin-chan/dsh-http-bridge) ·
  [`dsh-client-preferences`](https://github.com/miorin-chan/dsh-client-preferences) ·
  [`dsh-voice-dictation`](https://github.com/miorin-chan/dsh-voice-dictation) ·
  [`text-morphisms`](https://github.com/miorin-chan/text-morphisms) ·
  [`draft-match`](https://github.com/miorin-chan/draft-match) ·
  [`cs-ai-acronyms`](https://github.com/miorin-chan/cs-ai-acronyms)
- **展柜截图与测试套件：** [`vitrine-shots`](https://github.com/miorin-chan/vitrine-shots) ·
  [`dsh-plugin-shots`](https://github.com/miorin-chan/dsh-plugin-shots) ·
  [`dsh-plugin-test-kit`](https://github.com/miorin-chan/dsh-plugin-test-kit)

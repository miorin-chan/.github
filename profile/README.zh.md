<div align="center">

# Project Miorin

*Compression is Comprehension.*

面向 **DeepSeek Harness (DSH)** 的模块化体验改良计划 — 九个 Atlas 主题包、一个管理入口、零宿主侵入。

[English](https://github.com/miorin-chan) · **简体中文**

</div>

所有插件跟随 DSH 深浅主题与界面语言，每项功能均可独立调节或随时停用，不改动宿主本体。
下方每张截图均随页面主题自动切换，并与正文语言一致。

## 10 秒上手

需要 **DeepSeek Harness `0.3.0-rc.4` 或更新版本**（`<0.3.1-0`，桌面版或 Web 版）。

1. 在 DeepSeek Harness 中打开 **插件 → 添加插件**，输入 `@miorin/dsh-atlas-atlas`。
2. 打开 **插件 → 模块模块化改良计划**，按需启停九个主题包，并可在列表内直接展开调节子功能。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-atlas-atlas/main/docs/assets/screenshots/main-dark.png">
  <img width="798" alt="模块模块化改良计划总控页面，展示全部九个主题包并展开工作区模块化改良计划" src="https://raw.githubusercontent.com/miorin-chan/dsh-atlas-atlas/main/docs/assets/screenshots/main-light.png">
</picture>

> 每个子插件也可以按 `@miorin/dsh-*` 单独安装。
> 如果你此前单装过其中某些插件，切到对应的 Atlas 聚合包前请先停用单装副本。

## 整页工作台

### 版本工作台 — 同时面向 Git 与 Jujutsu

在同一个三栏工作台里阅读工作区改动、语法高亮 diff 与带泳道的提交历史：左栏是仓库与工作树，
中栏是时间线，右栏是所选提交的改动文件与 diff。它既住在 DSH 右侧栏，也能在左侧栏打开全宽工作区标签，
同时支持 **Git** 与 **Jujutsu**。
面板本体是可嵌入的 [`@miorin/repo-atelier`](https://github.com/miorin-chan/repo-atelier) 包，
由 [`dsh-repo-atelier`](https://github.com/miorin-chan/dsh-repo-atelier) 接入 DSH（收录于 **脉络**）。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-repo-atelier/main/docs/assets/screenshots/main-dark.png">
  <img width="800" alt="版本工作台展示 Git 提交拓扑图与行内差异" src="https://raw.githubusercontent.com/miorin-chan/dsh-repo-atelier/main/docs/assets/screenshots/main-light.png">
</picture>

### 共鸣模式 — 在共享空间画布上与模型共读

在画布上选中批注，直接让模型在原位回应。PDF、Markdown、文本与图片都放在按工作区共享的二维空间画布上，
批注之间以不可变版本卡相连。
画布引擎是共享的 [`@miorin/resonance`](https://github.com/miorin-chan/resonance) 同构包，
由 [`dsh-resonance`](https://github.com/miorin-chan/dsh-resonance) 接入 DSH（**脉络** 中默认关闭，按需开启）。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-resonance/main/docs/assets/screenshots/main-dark.png">
  <img width="754" alt="共鸣画布中选中的两张批注卡片与呼唤模型操作" src="https://raw.githubusercontent.com/miorin-chan/dsh-resonance/main/docs/assets/screenshots/main-light.png">
</picture>

## 对话流中的顺手细节

### 下一步建议

每轮回复后给出两三条具体后续操作；点击只填入输入框草稿，绝不擅自发送
（[`dsh-next-actions`](https://github.com/miorin-chan/dsh-next-actions)，收录于 **会话**）。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-next-actions/main/assets/screen-card-zh-dark.svg">
  <img width="720" alt="对话回复下方的下一步建议按钮" src="https://raw.githubusercontent.com/miorin-chan/dsh-next-actions/main/assets/screen-card-zh.svg">
</picture>

### 私人结语

回合结束后按住 `⌘` / `Ctrl`，发送键变成休止符 `𝄽`，把想法存成对话末尾的私人结语，不再触发一轮模型调用
（[`dsh-session-caesura`](https://github.com/miorin-chan/dsh-session-caesura)，收录于 **会话**）。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-session-caesura/main/docs/assets/screenshots/main-dark.png">
  <img width="630" alt="对话末尾已保存的结语笔记卡片与常驻休止符按钮" src="https://raw.githubusercontent.com/miorin-chan/dsh-session-caesura/main/docs/assets/screenshots/main-light.png">
</picture>

## 对话旁的侧栏组件与浮窗

<table>
  <tr>
    <td width="48%" valign="middle">

**边记部** · [`dsh-sideby-note`](https://github.com/miorin-chan/dsh-sideby-note)（**脉络**）

在对话旁放一块轻量的工作区便笺，趁 agent 工作时随手记下想法：

- 记录待续事项并附带文件，不打断当前对话回合。
- 在 **工作区** 与 **全局** 视图间切换，也可从左侧栏打开整页视图。
- 需要时一键把便笺填入当前对话草稿并自动归档。

    </td>
    <td width="52%" align="center" valign="middle">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-sideby-note/main/docs/assets/screenshots/main-dark.png">
        <img width="288" alt="边记部面板展开待续与归档便笺" src="https://raw.githubusercontent.com/miorin-chan/dsh-sideby-note/main/docs/assets/screenshots/main-light.png">
      </picture>
    </td>
  </tr>
</table>

<table>
  <tr>
    <td width="50%" valign="top">

**中控台**（**列表**）

把各会话的审批、提问、计划审阅、服务启动提案与后台任务收束到侧栏底部的一个平铺列表；
待审批与待回答都可以在当前页面原地处理。

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/.github/main/profile/assets/activity-hub-dark.png">
    <img width="226" alt="侧栏中控台平铺显示待审批、待回答、服务提案与后台任务" src="https://raw.githubusercontent.com/miorin-chan/.github/main/profile/assets/activity-hub-light.png">
  </picture>
</p>

    </td>
    <td width="50%" valign="top">

**浮鲸传信**（**列表**，按需开启）

把等待处理的请求化作水面探头的大肥鱼：悬停查看摘要气泡，轻点原地展开原生审阅面板，
处理完毕后伴随水花潜返水面之下。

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

在左侧栏会话列表下方浏览当前工作区目录，点击任意文件即在右侧内置预览打开。
点击标题可在 **本轮文件 → 全部文件 → 收起** 间切换：空心圆标出只读，实心圆标出修改，支持实时搜索。

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-preview-file-navigation/main/docs/assets/screenshots/turn-files-dark.png">
    <img width="224" alt="左侧栏工作区文件面板显示本轮只读与修改过的文件" src="https://raw.githubusercontent.com/miorin-chan/dsh-preview-file-navigation/main/docs/assets/screenshots/turn-files-light.png">
  </picture>
</p>

    </td>
    <td width="50%" valign="top">

**模型预设** · [`dsh-model-presets`](https://github.com/miorin-chan/dsh-model-presets)（**会话**）

把提供方、模型与思考等级一起存成预设，在模型菜单里一键切换，或直接拖动三档预设滑块。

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

**本地语音输入与口述整理**（**语音**）

通过 DSH 原生麦克风按钮用 **Qwen3-ASR** 在主机本地转写（Apple Silicon Mac 走 MLX，其他平台走
sherpa-onnx CPU，录音不上传云端），再用可编辑术语表、规则清理与可选的千问润色整理听写草稿。

    </td>
    <td width="50%" valign="top">

**消息翻译、对话回退、标题历史与更多**（**会话** / **外观**）

就地翻译消息、把消息连同附件放回输入框、恢复曾用会话标题、空闲时切换 Agent 预设、
为不同事件选择提示音、引用较早会话，以及下方主题包里的整组侧栏与峰谷时钟体验。

    </td>
  </tr>
</table>

## 全部九个模块化改良计划（Atlas）

每个聚合包在插件页只占一张卡片，卡内每项功能仍可独立开关，也能单独安装：

| 主题包 | 解决什么问题 | 包名 |
| --- | --- | --- |
| [**工作区**](https://github.com/miorin-chan/dsh-atlas-workspace) | 工作区与会话切换、左侧栏本轮文件树（预览与搜索）、标题入口与工作区标签、按工作区默认预设，以及归档后留在当前工作区。 | `@miorin/dsh-atlas-workspace` |
| [**会话**](https://github.com/miorin-chan/dsh-atlas-session) | 下一步建议、私人结语、Agent 与模型预设、事件提示音、标题历史、对话回退、会话引用、消息翻译、排队发送提示与新会话自动置顶。 | `@miorin/dsh-atlas-session` |
| [**列表**](https://github.com/miorin-chan/dsh-atlas-list) | 侧栏列表视图、未发送草稿、工作区副标题、常驻关注会话、中控台、待审批、待回答、后台任务栏、收起侧栏状态计数与可选的浮鲸传信。 | `@miorin/dsh-atlas-list` |
| [**脉络**](https://github.com/miorin-chan/dsh-atlas-continuity) | 版本工作台、边记部与默认关闭的共鸣模式。 | `@miorin/dsh-atlas-continuity` |
| [**外观**](https://github.com/miorin-chan/dsh-atlas-visual) | Claude 风格界面皮肤、侧栏品牌与账号卡片调整、更宽的右侧栏布局、快捷键互换、DeepSeek 峰谷时钟与更安静的右键菜单。 | `@miorin/dsh-atlas-visual` |
| [**插件**](https://github.com/miorin-chan/dsh-atlas-plugin) | 插件面板快捷键与默认页签、页签排序、插件与成员搜索、本地插件重载，以及插件更新前的安全审计草稿。 | `@miorin/dsh-atlas-plugin` |
| [**移动端**](https://github.com/miorin-chan/dsh-atlas-mobile) | 手机 Web 端左缘滑动返回、iOS 主屏幕顶部留白适配，以及点按输入框再聚焦。 | `@miorin/dsh-atlas-mobile` |
| [**运行时**](https://github.com/miorin-chan/dsh-atlas-runtime) | 默认关闭的外部服务宿主（herdr、WezTerm、tmux、pm2）与外部 ACP 编码智能体，支持交互式多轮会话。 | `@miorin/dsh-atlas-runtime` |
| [**语音**](https://github.com/miorin-chan/dsh-atlas-voice) | 默认关闭的本地 Qwen3-ASR 语音输入与口述整理，合在一张卡里。 | `@miorin/dsh-atlas-voice` |

---

**写给插件开发者：** 如果你在开发 DSH 插件或聚合包，也可以直接复用我们以 MIT 协议开源的组件：
[`@miorin/dsh-aggregate`](https://github.com/miorin-chan/dsh-aggregate)（聚合包运行时与清单生成）、
[`@miorin/dsh-plugin-knobs-ui`](https://github.com/miorin-chan/dsh-plugin-knobs-ui)（细粒度设置布局）、
`@miorin/dsh-interaction-ui`（原位浮层与输入框窗沿）、
[`@miorin/dsh-voice-dictation`](https://github.com/miorin-chan/dsh-voice-dictation)（共享听写）、
[`@miorin/dsh-sidebar-anchors`](https://github.com/miorin-chan/dsh-sidebar-anchors)、
[`@miorin/dsh-header-badge`](https://github.com/miorin-chan/dsh-header-badge)、
[`@miorin/repo-atelier`](https://github.com/miorin-chan/repo-atelier) 与
[`@miorin/resonance`](https://github.com/miorin-chan/resonance)。

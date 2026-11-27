# Project Miorin

> Compression is Comprehension.

[English](https://github.com/miorin-chan)

面向 **DeepSeek Harness (DSH)** 的模块化体验改良计划——从回复后的下一步建议、不打断对话的休止符私人结语、
能一眼标出本轮读写的工作区文件树，到温和耐看的界面皮肤与内嵌版本管理。
只需装一个入口包，按需开启想要的功能；每项都能独立调节，随时停用且不改动宿主本体。

## 10 秒上手

需要 **DeepSeek Harness `0.2.2-rc.5` 或更新版本**（桌面版或 Web 版）。

1. 在 DeepSeek Harness 中打开 **插件 → 添加插件**，输入 `@miorin/dsh-atlas-atlas`。
2. 打开 **插件 → 模块模块化改良计划**，按需启停七个主题包，并可在列表内直接展开调节子功能。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-atlas-atlas/main/docs/assets/screenshots/main-dark.png">
  <img alt="模块模块化改良计划总控页面，展示七个主题包及展开后的子插件开关" src="https://raw.githubusercontent.com/miorin-chan/dsh-atlas-atlas/main/docs/assets/screenshots/main-light.png">
</picture>

> 每个子插件也可以按 `@miorin/dsh-*` 单独安装。
> 如果你此前单装过其中某些插件，切到对应的 Atlas 聚合包前请先停用单装副本。

## 特色功能一览

### 回复结束，顺手给出下一步建议

每轮回复完成后，下方自动总结当前进度并给出两三条具体操作建议——置顶推荐项、标出有风险的步骤；
点击按钮**只填入输入框草稿，绝不擅自发送**（[`dsh-next-actions`](https://github.com/miorin-chan/dsh-next-actions)，
收录于 **会话**）。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-next-actions/main/assets/card-preview-dark.png">
  <img alt="对话回复下方的下一步建议卡片" src="https://raw.githubusercontent.com/miorin-chan/dsh-next-actions/main/assets/card-preview-light.png">
</picture>

### 用休止符给对话留一条私人结语

一轮任务告一段落，只想记下结论或下一步想法、不想再发一轮对话给模型？
回合结束后按住 `⌘`（Windows / Linux 为 `Ctrl`），发送键会变成休止符 `𝄽`；
点击或按 `Mod+Enter` 即可把结语保存在对话末尾的本地浏览器中，随时追加、回退编辑，
或日后直接作为消息发出（[`dsh-session-caesura`](https://github.com/miorin-chan/dsh-session-caesura)，收录于 **会话**）。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-session-caesura/main/docs/assets/screenshots/main-dark.png">
  <img alt="对话末尾已保存的休止符结语笔记卡片与输入框常驻休止符按钮" src="https://raw.githubusercontent.com/miorin-chan/dsh-session-caesura/main/docs/assets/screenshots/main-light.png">
</picture>

### 一眼看清 Agent 本轮读写了哪些文件

在左侧栏会话列表下方直接浏览当前工作区目录，点击任意文件即在右侧内置预览打开。
点击工作区标题即可按 **本轮文件 → 全部文件 → 收起** 三态切换：
空心圆标出本轮只读过的文件，实心圆标出本轮修改过的文件，点击放大镜还能按文件名或路径实时
检索（[`dsh-preview-file-navigation`](https://github.com/miorin-chan/dsh-preview-file-navigation)，收录于 **工作区**）。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-preview-file-navigation/main/docs/assets/screenshots/turn-files-dark.png">
  <img width="280" alt="左侧栏工作区文件面板显示本轮只读（空心圆）与修改（实心圆）文件" src="https://raw.githubusercontent.com/miorin-chan/dsh-preview-file-navigation/main/docs/assets/screenshots/turn-files-light.png">
</picture>

### 更适合长时间阅读的温和皮肤

换上暖纸浅色 / 炭灰深色表面与柔和圆角排版，不改布局、快捷键与焦点行为，
随时可在 **设置 → 通用** 中一键开关（[`dsh-claudelike-ui`](https://github.com/miorin-chan/dsh-claudelike-ui)，
收录于 **外观**）。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-claudelike-ui/main/docs/images/preview-dark.png">
  <img alt="启用 Claude 风格 UI 皮肤后的 DeepSeek Harness 界面" src="https://raw.githubusercontent.com/miorin-chan/dsh-claudelike-ui/main/docs/images/preview-light.png">
</picture>

### 专为 DeepSeek Harness 打磨的日常细节

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>DeepSeek 峰谷时间条</strong><br>
      在侧栏底部直观显示未来 12 小时的峰时、谷时与节假日区间及实时倒计时
      （<a href="https://github.com/miorin-chan/dsh-peak-pricing-sidebar"><code>dsh-peak-pricing-sidebar</code></a>）。<br><br>
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-peak-pricing-sidebar/main/docs/assets/screenshots/main-dark.png">
        <img alt="侧栏底部显示的 12 小时 DeepSeek 峰谷时间条与倒计时" src="https://raw.githubusercontent.com/miorin-chan/dsh-peak-pricing-sidebar/main/docs/assets/screenshots/main-light.png">
      </picture>
    </td>
    <td width="50%" valign="top">
      <strong>消息内一键翻译</strong><br>
      在任意消息下方直接翻译对照，不用切出对话反复复制粘贴
      （<a href="https://github.com/miorin-chan/dsh-message-translate"><code>dsh-message-translate</code></a>）。<br><br>
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-message-translate/main/docs/assets/screenshots/main-dark.png">
        <img alt="消息气泡下方就地展开的翻译结果" src="https://raw.githubusercontent.com/miorin-chan/dsh-message-translate/main/docs/assets/screenshots/main-light.png">
      </picture>
    </td>
  </tr>
</table>

### 内嵌 Git 与 Jujutsu 版本管理

需要在对话旁对照仓库现状时，右侧栏即可直接查看工作区改动、
行内语法高亮 Diff、带泳道的提交历史、多工作树、分支/贮藏操作与一键上游同步，
同时支持 **Git** 与 **Jujutsu**（[`dsh-vcs-panel`](https://github.com/miorin-chan/dsh-vcs-panel)，收录于 **脉络**）。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-vcs-panel/main/docs/assets/screenshots/main-dark.png">
  <img alt="DeepSeek Harness 右侧栏中的 Git 提交拓扑图与行内 Diff" src="https://raw.githubusercontent.com/miorin-chan/dsh-vcs-panel/main/docs/assets/screenshots/main-light.png">
</picture>

## 全部七个模块化改良计划（Atlas）

每个聚合包在插件页只占一张卡片，卡内每项功能均可独立开关，并自动跟随 DSH 深浅主题与界面语言：

| 主题包 | 解决什么问题 | 包名 |
| --- | --- | --- |
| [**工作区**](https://github.com/miorin-chan/dsh-atlas-workspace) | 左侧栏工作区文件树（标识本轮只读/修改文件、点击预览与路径搜索）、会话检索与工作区切换、标题旁工作区标签，以及各工作区默认 Agent 预设。 | `@miorin/dsh-atlas-workspace` |
| [**会话**](https://github.com/miorin-chan/dsh-atlas-session) | 下一步建议、私人结语笔记（[`dsh-session-caesura`](https://github.com/miorin-chan/dsh-session-caesura)）、对话回退、消息翻译、空闲切换预设、macOS 提示音、标题历史、排队发送提示与新会话自动置顶。 | `@miorin/dsh-atlas-session` |
| [**列表**](https://github.com/miorin-chan/dsh-atlas-list) | 左侧栏列表三态切换、未发送草稿标记、顶置常驻关注会话、跨会话后台任务栏，以及收起侧栏时的状态计数。 | `@miorin/dsh-atlas-list` |
| [**脉络**](https://github.com/miorin-chan/dsh-atlas-continuity) | 右侧栏 Git / Jujutsu 版本管理面板（[`dsh-vcs-panel`](https://github.com/miorin-chan/dsh-vcs-panel)）与对话旁的轻量工作区便笺（[`dsh-sideby-note`](https://github.com/miorin-chan/dsh-sideby-note)）。 | `@miorin/dsh-atlas-continuity` |
| [**外观**](https://github.com/miorin-chan/dsh-atlas-visual) | Claude 风格 UI 皮肤、自定义或隐藏侧栏品牌与登录卡片、宽右侧栏/全屏展开、按需启动收起侧栏，以及 DeepSeek 峰谷时间。 | `@miorin/dsh-atlas-visual` |
| [**插件**](https://github.com/miorin-chan/dsh-atlas-plugin) | 一键呼出/返回插件面板、从原始来源重载本地插件，以及在更新插件前自动起草防御性代码安全审计。 | `@miorin/dsh-atlas-plugin` |
| [**移动端**](https://github.com/miorin-chan/dsh-atlas-mobile) | 手机 Web 端左缘滑动返回与 iOS 主屏幕顶部模糊带留白适配。 | `@miorin/dsh-atlas-mobile` |

---

**写给插件开发者：** 如果你在开发 DSH 插件或聚合包，可以直接复用我们以 MIT 协议开源的
[`@miorin/dsh-aggregate`](https://github.com/miorin-chan/dsh-aggregate)（聚合包运行时与清单生成）与
[`@miorin/dsh-plugin-knobs-ui`](https://github.com/miorin-chan/dsh-plugin-knobs-ui)（详情页细粒度设置布局组件）。

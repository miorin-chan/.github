<div align="center">

# Project: Miorin

*Modular, Incremental, Accumulative.*

Modular upgrades for **DeepSeek Harness** — standalone plugins, one manager, zero host patches.

**English** · [简体中文](https://github.com/miorin-chan/.github/blob/main/profile/README.zh.md)

</div>

## Get Started

Requires DeepSeek Harness `0.3.0-rc.4` (`<0.3.1-0`). Add [`@miorin/dsh-atlas-atlas`](https://github.com/miorin-chan/dsh-atlas-atlas) in **Plugins → Add plugin** to toggle standalone plugins across all nine topics (alongside **Settings → Atlas** via [`@miorin/dsh-atlas-profile`](https://github.com/miorin-chan/dsh-atlas-profile)), or install any `@miorin/dsh-*` plugin directly:

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-atlas-atlas/main/docs/assets/screenshots/main-en-dark.png">
  <img width="798" alt="Atlas Modular Improvement Plan showing all nine topics with Workspace expanded" src="https://raw.githubusercontent.com/miorin-chan/dsh-atlas-atlas/main/docs/assets/screenshots/main-en-light.png">
</picture>

## Workbenches

### Repo Atelier · [`dsh-repo-atelier`](https://github.com/miorin-chan/dsh-repo-atelier)

Three-column **Git & Jujutsu** workbench with lane graphs and inline diffs — powered by [`@miorin/repo-atelier`](https://github.com/miorin-chan/repo-atelier) (*Continuity*).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-repo-atelier/main/docs/assets/screenshots/main-en-dark.png">
  <img width="800" alt="Repo Atelier showing a Git commit graph and inline diff" src="https://raw.githubusercontent.com/miorin-chan/dsh-repo-atelier/main/docs/assets/screenshots/main-en-light.png">
</picture>

### Resonance · [`dsh-resonance`](https://github.com/miorin-chan/dsh-resonance)

Shared spatial canvas for co-reading PDFs, Markdown, and images with linked annotations — powered by [`@miorin/resonance`](https://github.com/miorin-chan/resonance) (*Continuity*, opt-in).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-resonance/main/docs/assets/screenshots/main-en-dark.png">
  <img width="754" alt="Resonance canvas with two selected annotation cards and Summon model" src="https://raw.githubusercontent.com/miorin-chan/dsh-resonance/main/docs/assets/screenshots/main-en-light.png">
</picture>

## In the Flow

### Suggested Next Actions · [`dsh-next-actions`](https://github.com/miorin-chan/dsh-next-actions)

Follow-up buttons below each reply — clicks fill the draft and never auto-send (*Session*).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-next-actions/main/assets/screen-card-en-dark.svg">
  <img width="720" alt="Suggested next action buttons below an assistant reply" src="https://raw.githubusercontent.com/miorin-chan/dsh-next-actions/main/assets/screen-card-en.svg">
</picture>

### Private Closing Notes · [`dsh-session-caesura`](https://github.com/miorin-chan/dsh-session-caesura)

Hold `⌘` / `Ctrl` to save a private note (`𝄽`) at turn end without another model call (*Session*).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-session-caesura/main/docs/assets/screenshots/main-en-dark.png">
  <img width="630" alt="Saved closing note card at turn end with the persistent rest button" src="https://raw.githubusercontent.com/miorin-chan/dsh-session-caesura/main/docs/assets/screenshots/main-en-light.png">
</picture>

### Sideby Note · [`dsh-sideby-note`](https://github.com/miorin-chan/dsh-sideby-note)

Workspace notepad with attachments, global view, and one-click draft insert (*Continuity*).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-sideby-note/main/docs/assets/screenshots/main-en-dark.png">
  <img width="496" alt="Sideby Note panel with open and archived notes" src="https://raw.githubusercontent.com/miorin-chan/dsh-sideby-note/main/docs/assets/screenshots/main-en-light.png">
</picture>

## Sidebar & Popovers

<table>
<tr>
<td width="50%" valign="top">

**Activity hub** (*List*)

Approvals, questions, service proposals, and jobs in one sidebar list.

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/.github/main/profile/assets/activity-hub-en-dark.png">
<img width="226" alt="Activity hub listing pending approvals, a question, a service proposal, and a running job" src="https://raw.githubusercontent.com/miorin-chan/.github/main/profile/assets/activity-hub-en-light.png">
</picture>
</p>

</td>
<td width="50%" valign="top">

**Whale post** (*List*, opt-in)

Breaching whale alerts with hover peek and in-place review.

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/.github/main/profile/assets/whale-post-en-dark.png">
<img width="227" alt="Whale girl breaching with a peek bubble summarizing a pending request" src="https://raw.githubusercontent.com/miorin-chan/.github/main/profile/assets/whale-post-en-light.png">
</picture>
</p>

</td>
</tr>
</table>

<table>
<tr>
<td width="50%" valign="top">

**Workspace files** · [`dsh-preview-file-navigation`](https://github.com/miorin-chan/dsh-preview-file-navigation) (*Workspace*)

Current-turn read/edit file tree with built-in preview and search.

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-preview-file-navigation/main/docs/assets/screenshots/turn-files-en-dark.png">
<img width="224" alt="Workspace files panel showing files read and edited during the current turn" src="https://raw.githubusercontent.com/miorin-chan/dsh-preview-file-navigation/main/docs/assets/screenshots/turn-files-en-light.png">
</picture>
</p>

</td>
<td width="50%" valign="top">

**Model presets** · [`dsh-model-presets`](https://github.com/miorin-chan/dsh-model-presets) (*Session*)

Save provider, model, and effort together; switch via a preset slider.

<p align="center">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-model-presets/main/docs/assets/screenshots/main-en-dark.png">
<img width="218" alt="Model menu showing a three-step preset slider" src="https://raw.githubusercontent.com/miorin-chan/dsh-model-presets/main/docs/assets/screenshots/main-en-light.png">
</picture>
</p>

</td>
</tr>
</table>

<table>
<tr>
<td width="50%" valign="top">

**Local voice** (*Voice*)

Local **Qwen3-ASR** transcription (MLX / sherpa-onnx, no upload) plus glossary-guided dictation cleanup.

</td>
<td width="50%" valign="top">

**And more** (*Session* & *Visual*)

In-place translation, rewind, title history, Agent presets, event sounds, session mentions, and peak/off-peak clock.

</td>
</tr>
</table>

## Atlas Topics

Every feature ships as a standalone `@miorin/dsh-*` plugin. Manage all nine topics and scenarios from [`@miorin/dsh-atlas-atlas`](https://github.com/miorin-chan/dsh-atlas-atlas) and [`@miorin/dsh-atlas-profile`](https://github.com/miorin-chan/dsh-atlas-profile), or install individual plugins directly.

| Topic | Highlights |
| --- | --- |
| **Workspace** | [`dsh-workspace-switcher`](https://github.com/miorin-chan/dsh-workspace-switcher), [`dsh-preview-file-navigation`](https://github.com/miorin-chan/dsh-preview-file-navigation), title badges, default presets, stay after archive |
| **Session** | [`dsh-next-actions`](https://github.com/miorin-chan/dsh-next-actions), [`dsh-session-caesura`](https://github.com/miorin-chan/dsh-session-caesura), [`dsh-model-presets`](https://github.com/miorin-chan/dsh-model-presets), sounds, rewind, translation |
| **List** | [`dsh-session-list-toggle`](https://github.com/miorin-chan/dsh-session-list-toggle), [`dsh-session-draft`](https://github.com/miorin-chan/dsh-session-draft), [`dsh-watched-sessions`](https://github.com/miorin-chan/dsh-watched-sessions), Activity hub, Whale post (opt-in) |
| **Continuity** | [`dsh-repo-atelier`](https://github.com/miorin-chan/dsh-repo-atelier), [`dsh-sideby-note`](https://github.com/miorin-chan/dsh-sideby-note), optional [`dsh-resonance`](https://github.com/miorin-chan/dsh-resonance) canvas |
| **Visual** | [`dsh-claudelike-ui`](https://github.com/miorin-chan/dsh-claudelike-ui), sidebar tweaks, [`dsh-peak-clock`](https://github.com/miorin-chan/dsh-peak-clock), quiet context menu |
| **Plugin** | [`dsh-plugin-search`](https://github.com/miorin-chan/dsh-plugin-search), [`dsh-plugin-tab-order`](https://github.com/miorin-chan/dsh-plugin-tab-order), shortcuts, local reload, update security audit |
| **Mobile** | [`dsh-swipe-back`](https://github.com/miorin-chan/dsh-swipe-back), iOS top clearance, tap-to-focus composer |
| **Runtime** | Opt-in [`dsh-byo-service-hosts`](https://github.com/miorin-chan/dsh-byo-service-hosts) and [`dsh-acp-agents`](https://github.com/miorin-chan/dsh-acp-agents) |
| **Voice** | Local [`dsh-qwen3-asr`](https://github.com/miorin-chan/dsh-qwen3-asr) input (opt-in), [`dsh-dictation-refine`](https://github.com/miorin-chan/dsh-dictation-refine), draft glossary |

---

**Building DSH plugins?** Shared MIT packages:
[`dsh-plugin-knobs-ui`](https://github.com/miorin-chan/dsh-plugin-knobs-ui) ·
`dsh-interaction-ui` ·
[`dsh-voice-dictation`](https://github.com/miorin-chan/dsh-voice-dictation) ·
[`dsh-sidebar-anchors`](https://github.com/miorin-chan/dsh-sidebar-anchors) ·
[`dsh-header-badge`](https://github.com/miorin-chan/dsh-header-badge) ·
[`repo-atelier`](https://github.com/miorin-chan/repo-atelier) ·
[`resonance`](https://github.com/miorin-chan/resonance)

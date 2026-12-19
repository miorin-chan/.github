# Project Miorin

> Compression is Comprehension.

[简体中文](https://github.com/miorin-chan/.github/blob/main/profile/README.zh.md)

Modular, incremental upgrades for **DeepSeek Harness (DSH)**.
Nine Atlas bundles collect plugins that add a version workbench, a spatial co-reading canvas,
workspace notes, a cross-session activity hub, local voice input, and many smaller details.
Install one manager package, turn on only what you want, and switch any feature off without
modifying DSH itself. Every plugin follows DSH light/dark themes and interface languages;
the screenshots in each document match the document's language.

## Get Started

Requires **DeepSeek Harness `0.3.0-rc.4` or newer** (`<0.3.1-0`; Desktop or Web).

1. Open **Plugins → Add plugin** in DeepSeek Harness and enter `@miorin/dsh-atlas-atlas`.
2. Open **Plugins → Atlas Modular Improvement Plan** to enable any bundle and fine-tune individual features inline.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-atlas-atlas/main/docs/assets/screenshots/main-en-dark.png">
  <img alt="Atlas Modular Improvement Plan showing all nine bundles with Workspace Modular Improvement Plan expanded" src="https://raw.githubusercontent.com/miorin-chan/dsh-atlas-atlas/main/docs/assets/screenshots/main-en-light.png">
</picture>

> Every feature can also be installed standalone under `@miorin/dsh-*`.
> If you switch from standalone plugins to an Atlas bundle that includes them, disable the
> standalone copies first.

## Highlights

### A Version Workbench for Git and Jujutsu

Read working changes, syntax-highlighted diffs, and commit history with a lane graph in one
three-column workbench: repositories and worktrees on the left, history in the middle, and the
selected step's diffs and files on the right. It runs in DSH's right sidebar and as a full-width
workspace tab, and supports both **Git** and **Jujutsu**.
The panel is the embeddable [`@miorin/repo-atelier`](https://github.com/miorin-chan/repo-atelier)
package hosted by [`dsh-repo-atelier`](https://github.com/miorin-chan/dsh-repo-atelier) (part of **Continuity**).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-repo-atelier/main/docs/assets/screenshots/main-en-dark.png">
  <img alt="Repo Atelier showing a Git commit graph and inline diff" src="https://raw.githubusercontent.com/miorin-chan/dsh-repo-atelier/main/docs/assets/screenshots/main-en-light.png">
</picture>

### Co-Read Papers on a Shared Canvas

Select annotations and ask the model to respond right on the canvas. PDFs, Markdown, text, and
images live on a workspace-shared spatial canvas with linked, immutable annotation cards.
The canvas engine is the isomorphic [`@miorin/resonance`](https://github.com/miorin-chan/resonance)
package used by [`dsh-resonance`](https://github.com/miorin-chan/dsh-resonance) (opt-in in **Continuity**).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-resonance/main/docs/assets/screenshots/main-en-dark.png">
  <img alt="Resonance canvas with two selected annotation cards and Summon model" src="https://raw.githubusercontent.com/miorin-chan/dsh-resonance/main/docs/assets/screenshots/main-en-light.png">
</picture>

### Write Notes Beside the Agent

Keep a lightweight workspace notepad beside the conversation. Jot down open questions while the
agent works, attach files, switch between workspace and global views, or insert a note into the
current chat draft and archive it ([`dsh-sideby-note`](https://github.com/miorin-chan/dsh-sideby-note),
part of **Continuity**).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-sideby-note/main/docs/assets/screenshots/main-en-dark.png">
  <img alt="Sideby Note panel with open and archived notes" src="https://raw.githubusercontent.com/miorin-chan/dsh-sideby-note/main/docs/assets/screenshots/main-en-light.png">
</picture>

### Every Waiting Request in One Place

**Activity hub** collects approvals, questions, plan reviews, service launch proposals, and
background jobs from every session into one flat sidebar section. Review approvals in place and
answer questions without leaving the page (part of **List**, with its approval and question inbox plugins).

![Activity hub listing pending approvals, a question, a service proposal, and a running job](https://raw.githubusercontent.com/miorin-chan/.github/main/profile/assets/activity-hub-en-light.png)

Its optional companion **Whale post** turns those waiting requests into breaching whales on a calm
waterline. Hover to peek at a summary, click to open the same native review panel in place, and
watch it dive after the request is handled.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/.github/main/profile/assets/whale-post-en-dark.png">
  <img alt="Whale girl breaching with a peek bubble summarizing a pending request" src="https://raw.githubusercontent.com/miorin-chan/.github/main/profile/assets/whale-post-en-light.png">
</picture>

### Local Voice Input and Dictation Refinement

Transcribe with **Qwen3-ASR** locally on the DSH host through the native microphone button:
MLX on Apple Silicon Macs and sherpa-onnx on CPU elsewhere, with no recording upload.
**Dictation refine** cleans up dictated drafts with an editable glossary, rule-based cleanup, and
optional Qwen refinement (part of **Voice**, with Qwen input opt-in).

### See Which Files the Agent Touched This Turn

Browse the current turn's files below the session list and open any file in DSH's built-in preview.
Click the workspace header to cycle **current-turn files → all workspace files → collapsed**:
hollow dots mark files read this turn, filled dots mark edited files, and search filters paths on
the fly ([`dsh-preview-file-navigation`](https://github.com/miorin-chan/dsh-preview-file-navigation),
part of **Workspace**).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-preview-file-navigation/main/docs/assets/screenshots/turn-files-en-dark.png">
  <img width="300" alt="Workspace files panel showing files read and edited during the current turn" src="https://raw.githubusercontent.com/miorin-chan/dsh-preview-file-navigation/main/docs/assets/screenshots/turn-files-en-light.png">
</picture>

### Small Details That Keep Momentum

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>Suggested next actions</strong><br>
      After a reply, get two or three concrete follow-ups. Clicking one fills the input draft and
      never sends (<a href="https://github.com/miorin-chan/dsh-next-actions"><code>dsh-next-actions</code></a>, part of <strong>Session</strong>).<br><br>
      <img alt="Suggested next action buttons below an assistant reply" src="https://raw.githubusercontent.com/miorin-chan/dsh-next-actions/main/assets/screen-card-en.svg">
    </td>
    <td width="50%" valign="top">
      <strong>Private closing notes</strong><br>
      Hold <code>⌘</code> / <code>Ctrl</code> after a turn to save a private note at the end of the
      thread with the rest symbol <code>𝄽</code>, without triggering another model call
      (<a href="https://github.com/miorin-chan/dsh-session-caesura"><code>dsh-session-caesura</code></a>, part of <strong>Session</strong>).<br><br>
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-session-caesura/main/docs/assets/screenshots/main-en-dark.png">
        <img alt="Saved closing note card at turn end with the persistent rest button" src="https://raw.githubusercontent.com/miorin-chan/dsh-session-caesura/main/docs/assets/screenshots/main-en-light.png">
      </picture>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>Model presets</strong><br>
      Save a model, provider, and reasoning effort together, then switch between presets in one click
      or drag a preset slider in the model menu
      (<a href="https://github.com/miorin-chan/dsh-model-presets"><code>dsh-model-presets</code></a>, part of <strong>Session</strong>).<br><br>
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-model-presets/main/docs/assets/screenshots/main-en-dark.png">
        <img alt="Model menu showing a three-step preset slider" src="https://raw.githubusercontent.com/miorin-chan/dsh-model-presets/main/docs/assets/screenshots/main-en-light.png">
      </picture>
    </td>
    <td width="50%" valign="top">
      <strong>Message translation, rewind, history, and more</strong><br>
      Translate messages in place, rewind a message into the composer, restore earlier session titles,
      switch Agent presets while idle, choose per-event sounds, mention earlier sessions, and translate
      the whole session from the bundles below.
    </td>
  </tr>
</table>

## All Nine Atlas Bundles

Each bundle appears as one card in Plugins while every member keeps its own switch and works
standalone:

| Atlas | What it improves | Package |
| --- | --- | --- |
| [**Workspace**](https://github.com/miorin-chan/dsh-atlas-workspace) | Workspace and session switcher, current-turn workspace files with preview and search, title button, title badges, per-workspace default presets, and staying in the workspace after archiving. | `@miorin/dsh-atlas-workspace` |
| [**Session**](https://github.com/miorin-chan/dsh-atlas-session) | Next actions, private closing notes, Agent and model presets, event sounds, title history, rewind, session references, translation, queue indicator, and auto-pin. | `@miorin/dsh-atlas-session` |
| [**List**](https://github.com/miorin-chan/dsh-atlas-list) | Sidebar list views, drafts, workspace labels, watched sessions, Activity hub, approval and question inboxes, background jobs, collapsed-sidebar status, and optional Whale post. | `@miorin/dsh-atlas-list` |
| [**Continuity**](https://github.com/miorin-chan/dsh-atlas-continuity) | Repo Atelier version workbench, Sideby Note, and optional Resonance mode. | `@miorin/dsh-atlas-continuity` |
| [**Visual**](https://github.com/miorin-chan/dsh-atlas-visual) | Claude-like UI skin, sidebar brand and account card tweaks, wider sidebar layouts, shortcut swapping, DeepSeek peak/off-peak clock, and a quieter context menu. | `@miorin/dsh-atlas-visual` |
| [**Plugin**](https://github.com/miorin-chan/dsh-atlas-plugin) | Plugins shortcut and default tab, tab order, plugin and member search, local plugin reload, and security review drafts for plugin updates. | `@miorin/dsh-atlas-plugin` |
| [**Mobile**](https://github.com/miorin-chan/dsh-atlas-mobile) | Left-edge swipe back, iOS Home Screen top clearance, and tapping the composer to focus in sessions. | `@miorin/dsh-atlas-mobile` |
| [**Runtime**](https://github.com/miorin-chan/dsh-atlas-runtime) | Opt-in external Service Hosts (herdr, WezTerm, tmux, pm2) and external ACP coding agents, including interactive multi-turn sessions. | `@miorin/dsh-atlas-runtime` |
| [**Voice**](https://github.com/miorin-chan/dsh-atlas-voice) | Local Qwen3-ASR voice input (opt-in) and dictated draft refinement on one card. | `@miorin/dsh-atlas-voice` |

---

**For plugin authors:** Building DSH plugins or aggregate bundles?
We also publish the MIT-licensed building blocks under `@miorin`:
[`@miorin/dsh-aggregate`](https://github.com/miorin-chan/dsh-aggregate) (bundle runtime and manifest generator),
[`@miorin/dsh-plugin-knobs-ui`](https://github.com/miorin-chan/dsh-plugin-knobs-ui) (fine-grained settings layout),
`@miorin/dsh-interaction-ui` (anchored dialogs and composer disclosures),
[`@miorin/dsh-voice-dictation`](https://github.com/miorin-chan/dsh-voice-dictation) (shared dictation),
[`@miorin/dsh-sidebar-anchors`](https://github.com/miorin-chan/dsh-sidebar-anchors),
[`@miorin/dsh-header-badge`](https://github.com/miorin-chan/dsh-header-badge),
[`@miorin/repo-atelier`](https://github.com/miorin-chan/repo-atelier), and
[`@miorin/resonance`](https://github.com/miorin-chan/resonance).

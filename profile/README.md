<div align="center">

# Project Miorin

*Compression is Comprehension.*

Modular, incremental upgrades for **DeepSeek Harness (DSH)** — nine Atlas bundles, one manager, zero host patches.

**English** · [简体中文](https://github.com/miorin-chan/.github/blob/main/profile/README.zh.md)

</div>

Every plugin follows DSH light/dark themes and interface languages, and every feature can be tuned
or switched off without modifying DSH itself. The screenshots below follow your page theme and match
each document's language.

## Get Started

Requires **DeepSeek Harness `0.3.0-rc.4` or newer** (`<0.3.1-0`; Desktop or Web).

1. Open **Plugins → Add plugin** in DeepSeek Harness and enter `@miorin/dsh-atlas-atlas`.
2. Open **Plugins → Atlas Modular Improvement Plan** to enable any bundle and fine-tune individual features inline.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-atlas-atlas/main/docs/assets/screenshots/main-en-dark.png">
  <img width="798" alt="Atlas Modular Improvement Plan showing all nine bundles with Workspace Modular Improvement Plan expanded" src="https://raw.githubusercontent.com/miorin-chan/dsh-atlas-atlas/main/docs/assets/screenshots/main-en-light.png">
</picture>

> Every feature can also be installed standalone under `@miorin/dsh-*`.
> If you switch from standalone plugins to an Atlas bundle that includes them, disable the
> standalone copies first.

## Full-Width Workbenches

### Repo Atelier — A Version Workbench for Git and Jujutsu

Read working changes, syntax-highlighted diffs, and commit history with a lane graph in one
three-column workbench: repositories and worktrees on the left, history in the middle, and the
selected step's diffs and files on the right. It runs in DSH's right sidebar and as a full-width
workspace tab, and supports both **Git** and **Jujutsu**.
The panel is the embeddable [`@miorin/repo-atelier`](https://github.com/miorin-chan/repo-atelier)
package hosted by [`dsh-repo-atelier`](https://github.com/miorin-chan/dsh-repo-atelier) (part of **Continuity**).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-repo-atelier/main/docs/assets/screenshots/main-en-dark.png">
  <img width="800" alt="Repo Atelier showing a Git commit graph and inline diff" src="https://raw.githubusercontent.com/miorin-chan/dsh-repo-atelier/main/docs/assets/screenshots/main-en-light.png">
</picture>

### Resonance — Co-Read Papers on a Shared Canvas

Select annotations and ask the model to respond right on the canvas. PDFs, Markdown, text, and
images live on a workspace-shared spatial canvas with linked, immutable annotation cards.
The canvas engine is the isomorphic [`@miorin/resonance`](https://github.com/miorin-chan/resonance)
package used by [`dsh-resonance`](https://github.com/miorin-chan/dsh-resonance) (opt-in in **Continuity**).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-resonance/main/docs/assets/screenshots/main-en-dark.png">
  <img width="754" alt="Resonance canvas with two selected annotation cards and Summon model" src="https://raw.githubusercontent.com/miorin-chan/dsh-resonance/main/docs/assets/screenshots/main-en-light.png">
</picture>

## Inside the Conversation

### Suggested Next Actions

After a reply, get two or three concrete follow-ups. Clicking one fills the input draft and
never sends ([`dsh-next-actions`](https://github.com/miorin-chan/dsh-next-actions), part of **Session**).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-next-actions/main/assets/screen-card-en-dark.svg">
  <img width="720" alt="Suggested next action buttons below an assistant reply" src="https://raw.githubusercontent.com/miorin-chan/dsh-next-actions/main/assets/screen-card-en.svg">
</picture>

### Private Closing Notes

Hold `⌘` / `Ctrl` after a turn to save a private note at the end of the thread with the rest symbol `𝄽`,
without triggering another model call
([`dsh-session-caesura`](https://github.com/miorin-chan/dsh-session-caesura), part of **Session**).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-session-caesura/main/docs/assets/screenshots/main-en-dark.png">
  <img width="630" alt="Saved closing note card at turn end with the persistent rest button" src="https://raw.githubusercontent.com/miorin-chan/dsh-session-caesura/main/docs/assets/screenshots/main-en-light.png">
</picture>

## Beside the Conversation

<table>
  <tr>
    <td width="48%" valign="middle">

**Sideby Note** · [`dsh-sideby-note`](https://github.com/miorin-chan/dsh-sideby-note) (*Continuity*)

Keep a lightweight workspace notepad beside the conversation while the agent works:

- Jot down open questions and attach files without interrupting the active turn.
- Switch between **Workspace** and **Global** views, or open the full-page view from the sidebar.
- Insert any note into the current chat draft and archive it in one click.

    </td>
    <td width="52%" align="center" valign="middle">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-sideby-note/main/docs/assets/screenshots/main-en-dark.png">
        <img width="288" alt="Sideby Note panel with open and archived notes" src="https://raw.githubusercontent.com/miorin-chan/dsh-sideby-note/main/docs/assets/screenshots/main-en-light.png">
      </picture>
    </td>
  </tr>
</table>

<table>
  <tr>
    <td width="50%" valign="top">

**Activity hub** (*List*)

Collects approvals, questions, plan reviews, service launch proposals, and background jobs from
every session into one flat sidebar section so you can review and answer in place.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/.github/main/profile/assets/activity-hub-en-dark.png">
    <img width="226" alt="Activity hub listing pending approvals, a question, a service proposal, and a running job" src="https://raw.githubusercontent.com/miorin-chan/.github/main/profile/assets/activity-hub-en-light.png">
  </picture>
</p>

    </td>
    <td width="50%" valign="top">

**Whale post** (*List*, opt-in)

Turns waiting requests into breaching whales on a calm waterline. Hover to peek at a summary,
click to open the same native review panel in place, and watch it dive once handled.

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

Browse the current turn's files below the session list and open any file in DSH's built-in preview.
Click the header to cycle **current-turn → all files → collapsed**: hollow dots mark read files,
filled dots mark edits, and search filters paths on the fly.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-preview-file-navigation/main/docs/assets/screenshots/turn-files-en-dark.png">
    <img width="224" alt="Workspace files panel showing files read and edited during the current turn" src="https://raw.githubusercontent.com/miorin-chan/dsh-preview-file-navigation/main/docs/assets/screenshots/turn-files-en-light.png">
  </picture>
</p>

    </td>
    <td width="50%" valign="top">

**Model presets** · [`dsh-model-presets`](https://github.com/miorin-chan/dsh-model-presets) (*Session*)

Save a model, provider, and reasoning effort together, then switch between presets in one click
or drag a three-step preset slider directly in the model menu.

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

**Local voice input & dictation refinement** (*Voice*)

Transcribe with **Qwen3-ASR** locally on the DSH host through the native microphone button
(MLX on Apple Silicon Macs, sherpa-onnx on CPU elsewhere, with no recording upload), then clean up
drafts with an editable glossary, rules, and optional Qwen refinement.

    </td>
    <td width="50%" valign="top">

**Translation, rewind, history, and more** (*Session* & *Visual*)

Translate messages in place, rewind a message into the composer, restore earlier session titles,
switch Agent presets while idle, choose per-event sounds, mention earlier sessions, and customize
the sidebar or peak/off-peak clock from the bundles below.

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

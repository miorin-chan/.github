<div align="center">

# Project: Miorin

*Modular, Incremental, Accumulative*

Standalone plugins and UI building blocks for **DeepSeek Harness (DSH)**,
discovered and configured through [DSH Atlas](https://github.com/miorin-chan/dsh-atlas).

**English** · [简体中文](https://github.com/miorin-chan/.github/blob/main/profile/README.zh.md)

</div>

## Get Started

Open **Plugins → Add plugin** and enter [`@miorin/dsh-atlas`](https://www.npmjs.com/package/@miorin/dsh-atlas)
to install Universe and Profile together while DSH's native switches stay in control of every standalone plugin.

- [**Plugins → Universe**](https://github.com/miorin-chan/dsh-atlas-universe):
  click any region on the DSH map or filter across nine purposes to browse ~70 standalone plugins offline,
  unfold settings inline, and check for compatible updates.
- [**Settings → Atlas**](https://github.com/miorin-chan/dsh-atlas-profile):
  walk through the six-step setup guide or combine 13 task presets, review staged changes before applying,
  and keep habit-changing (*Heads up*) or experimental features set aside until you explicitly pick them.

If you are switching from the retired Atlas manager or standalone copies of Universe or Profile,
uninstall those first; keep any feature plugins you already use.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/.github/main/profile/assets/atlas-en-dark.png">
  <img width="800" alt="Universe Modular Improvement Plan showing the DSH map, task routes, and installable plugins" src="https://raw.githubusercontent.com/miorin-chan/.github/main/profile/assets/atlas-en-light.png">
</picture>

## Workspaces and Changes

### Repo Atelier · [`dsh-repo-atelier`](https://github.com/miorin-chan/dsh-repo-atelier)

Inspect repositories and worktrees, a lane commit graph, and inline diffs in a three-column **Git & Jujutsu**
workbench inside the right panel or as a full-width workspace tab, powered by
[`@miorin/repo-atelier`](https://github.com/miorin-chan/repo-atelier).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-repo-atelier/main/docs/assets/screenshots/main-en-dark.png">
  <img width="800" alt="Repo Atelier showing a Git commit graph and inline diff" src="https://raw.githubusercontent.com/miorin-chan/dsh-repo-atelier/main/docs/assets/screenshots/main-en-light.png">
</picture>

### Workspace files · [`dsh-preview-file-navigation`](https://github.com/miorin-chan/dsh-preview-file-navigation)

Cycle between current-turn files (`○` read, `●` edited), all workspace files, and collapsed mode
below the session list, with live path search and built-in preview.
Pair it with [`dsh-mermaid-render`](https://github.com/miorin-chan/dsh-mermaid-render) (*Mermaid renderer*)
to render diagrams in chat and files, and [`dsh-iceberg`](https://github.com/miorin-chan/dsh-iceberg)
(*Tip of the iceberg*) to inspect code line counts by language.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-preview-file-navigation/main/docs/assets/screenshots/turn-files-en-dark.png">
  <img width="224" alt="Workspace files panel showing files read and edited during the current turn" src="https://raw.githubusercontent.com/miorin-chan/dsh-preview-file-navigation/main/docs/assets/screenshots/turn-files-en-light.png">
</picture>

## Past Sessions and Side Notes

### View archived chats · [`dsh-archived-session-viewer`](https://github.com/miorin-chan/dsh-archived-session-viewer)

Open archived conversations directly in a read-only view without restoring them to the active session list.
To carry conclusions forward, [`dsh-session-distill`](https://github.com/miorin-chan/dsh-session-distill)
(*Session distill*) condenses long threads and
[`dsh-session-mention`](https://github.com/miorin-chan/dsh-session-mention) (*Reference in new chat*)
links earlier sessions into a fresh prompt.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-archived-session-viewer/main/docs/assets/screenshots/main-en-dark.png">
  <img width="800" alt="Archived conversation opened in a read-only view without unarchiving" src="https://raw.githubusercontent.com/miorin-chan/dsh-archived-session-viewer/main/docs/assets/screenshots/main-en-light.png">
</picture>

### Sideby Note · [`dsh-sideby-note`](https://github.com/miorin-chan/dsh-sideby-note)

Keep a lightweight workspace notepad beside the conversation with attachments, workspace and global views,
and one-click insert into the composer draft.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-sideby-note/main/docs/assets/screenshots/main-en-dark.png">
  <img width="496" alt="Sideby Note panel with open and archived notes" src="https://raw.githubusercontent.com/miorin-chan/dsh-sideby-note/main/docs/assets/screenshots/main-en-light.png">
</picture>

## In the Conversation Flow

### Suggested next actions · [`dsh-next-actions`](https://github.com/miorin-chan/dsh-next-actions)

Show two or three concrete follow-up buttons below each reply;
clicking one fills the composer draft and never auto-sends.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-next-actions/main/assets/screen-card-en-dark.svg">
  <img width="720" alt="Suggested next action buttons below an assistant reply" src="https://raw.githubusercontent.com/miorin-chan/dsh-next-actions/main/assets/screen-card-en.svg">
</picture>

### Caesura · Closing note · [`dsh-session-caesura`](https://github.com/miorin-chan/dsh-session-caesura)

Hold `⌘` / `Ctrl` after a turn to save a private closing note (`𝄽`) at the end of the thread
without triggering another model call.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-session-caesura/main/docs/assets/screenshots/main-en-dark.png">
  <img width="630" alt="Saved closing note card at turn end with the persistent rest button" src="https://raw.githubusercontent.com/miorin-chan/dsh-session-caesura/main/docs/assets/screenshots/main-en-light.png">
</picture>

### Model presets · [`dsh-model-presets`](https://github.com/miorin-chan/dsh-model-presets)

Save a provider, model, and reasoning effort together and switch in one click or on a three-step preset slider.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-model-presets/main/docs/assets/screenshots/main-en-dark.png">
  <img width="218" alt="Model menu showing a three-step preset slider" src="https://raw.githubusercontent.com/miorin-chan/dsh-model-presets/main/docs/assets/screenshots/main-en-light.png">
</picture>

## Waiting Requests and Local Voice

### Activity hub & Whale post · [`dsh-activity-hub`](https://github.com/miorin-chan/dsh-activity-hub) · [`dsh-whale-post`](https://github.com/miorin-chan/dsh-whale-post)

**Activity hub** gathers pending approvals, agent questions, plan reviews, service proposals,
and background jobs across sessions into one sidebar list for in-place replies.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-activity-hub/main/docs/assets/screenshots/main-en-dark.png">
  <img width="226" alt="Activity hub listing pending approvals, a question, a service proposal, and a running job" src="https://raw.githubusercontent.com/miorin-chan/dsh-activity-hub/main/docs/assets/screenshots/main-en-light.png">
</picture>

Its companion **Whale post** turns those waiting requests into breaching whales on a calm waterline,
with a peek summary on hover and the same in-place review panel on click.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-whale-post/main/docs/assets/screenshots/main-en-dark.png">
  <img width="227" alt="Whale girl breaching with a peek bubble summarizing a pending request" src="https://raw.githubusercontent.com/miorin-chan/dsh-whale-post/main/docs/assets/screenshots/main-en-light.png">
</picture>

### Local voice and dictation polish

Run **Qwen3-ASR** locally on the DSH host with no audio upload via
[`dsh-qwen3-asr`](https://github.com/miorin-chan/dsh-qwen3-asr) (*Voice input (Qwen3-ASR)*; MLX on Apple Silicon
or sherpa-onnx on CPU), send dictated text system-wide with
[`dsh-desktop-input`](https://github.com/miorin-chan/dsh-desktop-input) (*Desktop input*),
clean up transcripts through
[`dsh-dictation-refine`](https://github.com/miorin-chan/dsh-dictation-refine) (*Dictation refinement*),
and proofread domain terms with [`dsh-draft-glossary`](https://github.com/miorin-chan/dsh-draft-glossary)
(*Draft glossary*).

## Browse by Purpose

**Universe** and **Profile** organize the ~70 standalone plugins across nine shared purposes;
every `@miorin/dsh-*` package works on its own.

| Purpose | Plugins |
| --- | --- |
| **Sessions** | [`dsh-session-list-toggle`](https://github.com/miorin-chan/dsh-session-list-toggle), [`dsh-watched-sessions`](https://github.com/miorin-chan/dsh-watched-sessions), [`dsh-archived-session-viewer`](https://github.com/miorin-chan/dsh-archived-session-viewer), [`dsh-session-title-history`](https://github.com/miorin-chan/dsh-session-title-history), [`dsh-session-caesura`](https://github.com/miorin-chan/dsh-session-caesura), [`dsh-session-distill`](https://github.com/miorin-chan/dsh-session-distill), [`dsh-session-rewind`](https://github.com/miorin-chan/dsh-session-rewind), [`dsh-session-draft`](https://github.com/miorin-chan/dsh-session-draft), [`dsh-session-unread`](https://github.com/miorin-chan/dsh-session-unread) |
| **Writing** | [`dsh-next-actions`](https://github.com/miorin-chan/dsh-next-actions), [`dsh-quick-phrases`](https://github.com/miorin-chan/dsh-quick-phrases), [`dsh-session-mention`](https://github.com/miorin-chan/dsh-session-mention), [`dsh-message-translate`](https://github.com/miorin-chan/dsh-message-translate), [`dsh-composer-queue-indicator`](https://github.com/miorin-chan/dsh-composer-queue-indicator), [`dsh-composer-scroll-contain`](https://github.com/miorin-chan/dsh-composer-scroll-contain) |
| **Voice and text processing** | [`dsh-qwen3-asr`](https://github.com/miorin-chan/dsh-qwen3-asr), [`dsh-dictation-refine`](https://github.com/miorin-chan/dsh-dictation-refine), [`dsh-draft-glossary`](https://github.com/miorin-chan/dsh-draft-glossary), [`dsh-desktop-input`](https://github.com/miorin-chan/dsh-desktop-input) |
| **Workspaces and files** | [`dsh-repo-atelier`](https://github.com/miorin-chan/dsh-repo-atelier), [`dsh-preview-file-navigation`](https://github.com/miorin-chan/dsh-preview-file-navigation), [`dsh-workspace-switcher`](https://github.com/miorin-chan/dsh-workspace-switcher), [`dsh-sideby-note`](https://github.com/miorin-chan/dsh-sideby-note), [`dsh-mermaid-render`](https://github.com/miorin-chan/dsh-mermaid-render), [`dsh-iceberg`](https://github.com/miorin-chan/dsh-iceberg), [`dsh-workspace-after-archive`](https://github.com/miorin-chan/dsh-workspace-after-archive) |
| **Activity and alerts** | [`dsh-activity-hub`](https://github.com/miorin-chan/dsh-activity-hub), [`dsh-whale-post`](https://github.com/miorin-chan/dsh-whale-post), [`dsh-session-sounds`](https://github.com/miorin-chan/dsh-session-sounds), [`dsh-collapsed-sidebar-status`](https://github.com/miorin-chan/dsh-collapsed-sidebar-status), [`dsh-peak-clock`](https://github.com/miorin-chan/dsh-peak-clock) |
| **Layout and appearance** | [`dsh-claudelike-ui`](https://github.com/miorin-chan/dsh-claudelike-ui), [`dsh-aggressive-sidebar`](https://github.com/miorin-chan/dsh-aggressive-sidebar), [`dsh-subtle-sidebar`](https://github.com/miorin-chan/dsh-subtle-sidebar), [`dsh-compact-topbar`](https://github.com/miorin-chan/dsh-compact-topbar), [`dsh-reduce-motion`](https://github.com/miorin-chan/dsh-reduce-motion) |
| **Shortcuts and touch** | [`dsh-mobile-full-sidebar`](https://github.com/miorin-chan/dsh-mobile-full-sidebar), [`dsh-mobile-swipe-back`](https://github.com/miorin-chan/dsh-mobile-swipe-back), [`dsh-ios-top-clearance`](https://github.com/miorin-chan/dsh-ios-top-clearance), [`dsh-mobile-composer-collapse`](https://github.com/miorin-chan/dsh-mobile-composer-collapse), [`dsh-mobile-composer-focus`](https://github.com/miorin-chan/dsh-mobile-composer-focus), [`dsh-quiet-context-menu`](https://github.com/miorin-chan/dsh-quiet-context-menu) |
| **Models and agents** | [`dsh-model-presets`](https://github.com/miorin-chan/dsh-model-presets), [`dsh-agent-preset-switch`](https://github.com/miorin-chan/dsh-agent-preset-switch), [`dsh-workspace-default-preset`](https://github.com/miorin-chan/dsh-workspace-default-preset), [`dsh-acp-agents`](https://github.com/miorin-chan/dsh-acp-agents), [`dsh-byo-service-hosts`](https://github.com/miorin-chan/dsh-byo-service-hosts) |
| **Plugin management** | [`dsh-atlas-universe`](https://github.com/miorin-chan/dsh-atlas-universe), [`dsh-atlas-profile`](https://github.com/miorin-chan/dsh-atlas-profile), [`dsh-plugin-search`](https://github.com/miorin-chan/dsh-plugin-search), [`dsh-plugin-tab-order`](https://github.com/miorin-chan/dsh-plugin-tab-order), [`dsh-plugin-entry`](https://github.com/miorin-chan/dsh-plugin-entry), [`dsh-plugin-security-audit`](https://github.com/miorin-chan/dsh-plugin-security-audit), [`dsh-atlas-dev`](https://github.com/miorin-chan/dsh-atlas-dev) |

## Shared Building Blocks

MIT-licensed `@miorin/*` npm packages published alongside the plugins:

- **UI & Workbenches:** [`repo-atelier`](https://github.com/miorin-chan/repo-atelier) ·
  [`dsh-plugin-knobs-ui`](https://github.com/miorin-chan/dsh-plugin-knobs-ui) ·
  [`dsh-interaction-ui`](https://github.com/miorin-chan/dsh-interaction-ui) ·
  [`dsh-client-micro-ui`](https://github.com/miorin-chan/dsh-client-micro-ui) ·
  [`dsh-global-overlay`](https://github.com/miorin-chan/dsh-global-overlay) ·
  [`dsh-readonly-conversation`](https://github.com/miorin-chan/dsh-readonly-conversation) ·
  [`dsh-session-list`](https://github.com/miorin-chan/dsh-session-list) ·
  [`dsh-sidebar-anchors`](https://github.com/miorin-chan/dsh-sidebar-anchors) ·
  [`dsh-header-badge`](https://github.com/miorin-chan/dsh-header-badge)
- **Host, Voice & Text:** [`workspace-repositories`](https://github.com/miorin-chan/workspace-repositories) ·
  [`dsh-activity-bus`](https://github.com/miorin-chan/dsh-activity-bus) ·
  [`dsh-http-bridge`](https://github.com/miorin-chan/dsh-http-bridge) ·
  [`dsh-client-preferences`](https://github.com/miorin-chan/dsh-client-preferences) ·
  [`dsh-voice-dictation`](https://github.com/miorin-chan/dsh-voice-dictation) ·
  [`text-morphisms`](https://github.com/miorin-chan/text-morphisms) ·
  [`draft-match`](https://github.com/miorin-chan/draft-match) ·
  [`cs-ai-acronyms`](https://github.com/miorin-chan/cs-ai-acronyms)
- **Testing & Vitrine Shots:** [`vitrine-shots`](https://github.com/miorin-chan/vitrine-shots) ·
  [`dsh-plugin-shots`](https://github.com/miorin-chan/dsh-plugin-shots) ·
  [`dsh-plugin-test-kit`](https://github.com/miorin-chan/dsh-plugin-test-kit)

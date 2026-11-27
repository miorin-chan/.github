# Project Miorin

> Compression is Comprehension.

[简体中文](https://github.com/miorin-chan/.github/blob/main/profile/README.zh.md)

Thoughtful, modular upgrades for **DeepSeek Harness (DSH)**—from guided next steps,
private closing notes, and a workspace file tree that tracks what the agent read or edited this turn,
to a calmer visual skin and built-in version control.
Install once, turn on only the features you want, and switch anything off cleanly at any time.

## Get Started in 10 Seconds

Requires **DeepSeek Harness `0.2.2-rc.5` or newer** (Desktop or Web).

1. Open **Plugins → Add plugin** in DeepSeek Harness and enter `@miorin/dsh-atlas-atlas`.
2. Open **Plugins → Atlas Modular Improvement Plan** to enable any bundle and fine-tune individual features inline.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-atlas-atlas/main/docs/assets/screenshots/main-dark.png">
  <img alt="Atlas Modular Improvement Plan showing seven modular bundles with inline member switches" src="https://raw.githubusercontent.com/miorin-chan/dsh-atlas-atlas/main/docs/assets/screenshots/main-light.png">
</picture>

> Every feature can also be installed standalone under `@miorin/dsh-*`.
> If you switch from standalone plugins to an Atlas bundle that includes them, disable the
> standalone copies first.

## Highlights

*Most screenshots below show the Chinese DSH interface; plugins follow DSH light/dark themes and UI languages automatically.*

### Keep Momentum With Suggested Next Steps

After a reply finishes, see a short status line and two
or three concrete follow-ups—with recommended actions highlighted and risky steps clearly flagged.
Clicking a button fills your input draft
and **never auto-sends** ([`dsh-next-actions`](https://github.com/miorin-chan/dsh-next-actions), part of **Session**).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-next-actions/main/assets/card-preview-dark.png">
  <img alt="Suggested next action buttons below an assistant reply" src="https://raw.githubusercontent.com/miorin-chan/dsh-next-actions/main/assets/card-preview-light.png">
</picture>

### Close a Thought Privately With Caesura

Sometimes a turn is done, and you want to jot down your takeaway or next checkpoint
without triggering another model call.
Hold `⌘` (or `Ctrl`) after a turn to switch the send button into a musical rest (`𝄽`),
save a private closing note locally at the end of the thread, append to it anytime,
or turn it into a real message later ([`dsh-session-caesura`](https://github.com/miorin-chan/dsh-session-caesura),
part of **Session**).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-session-caesura/main/docs/assets/screenshots/main-dark.png">
  <img alt="Saved private closing note card at turn end with Copy, Rewind, and Send actions and the persistent musical rest button in the composer" src="https://raw.githubusercontent.com/miorin-chan/dsh-session-caesura/main/docs/assets/screenshots/main-light.png">
</picture>

### See Which Files the Agent Touched This Turn

Browse your session's working directory directly below the sidebar session list
and open any file in DSH's built-in preview.
Click the workspace header to cycle **current-turn files → all workspace files → collapsed**:
a hollow dot marks files read during the current turn,
a filled dot marks files edited, and the search button filters paths
on the fly ([`dsh-preview-file-navigation`](https://github.com/miorin-chan/dsh-preview-file-navigation),
part of **Workspace**).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-preview-file-navigation/main/docs/assets/screenshots/turn-files-dark.png">
  <img width="280" alt="Workspace files panel showing current-turn read (hollow dot) and edited (filled dot) files in the left sidebar" src="https://raw.githubusercontent.com/miorin-chan/dsh-preview-file-navigation/main/docs/assets/screenshots/turn-files-light.png">
</picture>

### A Calmer Look for Long Sessions

Switch to warm parchment light surfaces or charcoal dark surfaces with refined typography
and softened radii—without altering layout, shortcuts, or focus behavior.
Toggle it anytime in **Settings → General** ([`dsh-claudelike-ui`](https://github.com/miorin-chan/dsh-claudelike-ui),
part of **Visual**).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-claudelike-ui/main/docs/images/preview-dark.png">
  <img alt="DeepSeek Harness styled with the Claude-like UI skin" src="https://raw.githubusercontent.com/miorin-chan/dsh-claudelike-ui/main/docs/images/preview-light.png">
</picture>

### Everyday Details Built for DeepSeek Harness

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>DeepSeek Peak &amp; Off-Peak Timeline</strong><br>
      Glance at the next 12 hours of DeepSeek peak, off-peak, and holiday pricing with a live
      countdown above the sidebar footer
      (<a href="https://github.com/miorin-chan/dsh-peak-pricing-sidebar"><code>dsh-peak-pricing-sidebar</code></a>).<br><br>
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-peak-pricing-sidebar/main/docs/assets/screenshots/main-dark.png">
        <img alt="12-hour DeepSeek peak and off-peak pricing bar with countdown" src="https://raw.githubusercontent.com/miorin-chan/dsh-peak-pricing-sidebar/main/docs/assets/screenshots/main-light.png">
      </picture>
    </td>
    <td width="50%" valign="top">
      <strong>One-Click Message Translation</strong><br>
      Translate any message in place right below the bubble without copying text out of your
      session
      (<a href="https://github.com/miorin-chan/dsh-message-translate"><code>dsh-message-translate</code></a>).<br><br>
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-message-translate/main/docs/assets/screenshots/main-dark.png">
        <img alt="Inline translation displayed under a chat message" src="https://raw.githubusercontent.com/miorin-chan/dsh-message-translate/main/docs/assets/screenshots/main-light.png">
      </picture>
    </td>
  </tr>
</table>

### Built-In Git & Jujutsu Version Control

When you do want repository context beside the chat, inspect working changes, inline diffs,
commit history with a lane graph, worktrees, branches, stashes, and one-click upstream sync for both **Git**
and **Jujutsu** in the right sidebar ([`dsh-vcs-panel`](https://github.com/miorin-chan/dsh-vcs-panel),
part of **Continuity**).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/miorin-chan/dsh-vcs-panel/main/docs/assets/screenshots/main-dark.png">
  <img alt="Git commit graph and inline diff inside the DeepSeek Harness right sidebar" src="https://raw.githubusercontent.com/miorin-chan/dsh-vcs-panel/main/docs/assets/screenshots/main-light.png">
</picture>

## Explore All Seven Atlas Bundles

Every bundle groups related improvements into a single Plugins card while keeping an independent toggle
for each feature:

| Atlas | What it improves | Package |
| --- | --- | --- |
| [**Workspace**](https://github.com/miorin-chan/dsh-atlas-workspace) | Workspace file tree with current-turn read/edit markers and path search, session & workspace switcher, title badges, and per-workspace default Agent presets. | `@miorin/dsh-atlas-workspace` |
| [**Session**](https://github.com/miorin-chan/dsh-atlas-session) | Next actions, private closing notes ([`dsh-session-caesura`](https://github.com/miorin-chan/dsh-session-caesura)), conversation rewind, inline translation, idle preset switching, macOS notification sounds, title history, queued-send indicator, and auto-pin. | `@miorin/dsh-atlas-session` |
| [**List**](https://github.com/miorin-chan/dsh-atlas-list) | Three-state sidebar list toggle, unsent draft markers, watched sessions pinned to the top, cross-session background jobs, and session status counts when the sidebar is collapsed. | `@miorin/dsh-atlas-list` |
| [**Continuity**](https://github.com/miorin-chan/dsh-atlas-continuity) | Git & Jujutsu version control in the right sidebar ([`dsh-vcs-panel`](https://github.com/miorin-chan/dsh-vcs-panel)) and workspace notes beside the conversation ([`dsh-sideby-note`](https://github.com/miorin-chan/dsh-sideby-note)). | `@miorin/dsh-atlas-continuity` |
| [**Visual**](https://github.com/miorin-chan/dsh-atlas-visual) | Claude-like UI skin, customizable sidebar brand and signed-in card, fullscreen/wide right sidebar, optional collapsed startup, and DeepSeek peak pricing hours. | `@miorin/dsh-atlas-visual` |
| [**Plugin**](https://github.com/miorin-chan/dsh-atlas-plugin) | Quick keyboard toggle for the Plugins panel, reload local plugins from source, and draft a defensive code security audit before updating a plugin. | `@miorin/dsh-atlas-plugin` |
| [**Mobile**](https://github.com/miorin-chan/dsh-atlas-mobile) | Left-edge swipe back and iOS Home Screen top-bar clearance for the phone Web UI. | `@miorin/dsh-atlas-mobile` |

---

**For plugin authors:** Building DSH plugins or aggregate bundles?
We publish [`@miorin/dsh-aggregate`](https://github.com/miorin-chan/dsh-aggregate) (aggregate runtime
and manifest generator) and [`@miorin/dsh-plugin-knobs-ui`](https://github.com/miorin-chan/dsh-plugin-knobs-ui)
(shared React settings layout), all MIT-licensed on npm under `@miorin`.

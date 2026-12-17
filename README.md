# Tab Hibernate

A small Manifest V3 extension for manually hibernating tabs in Chromium-based browsers that support the `tabs.discard` and `contextMenus` extension APIs.

## Features

- Right-click an inactive tab and choose **Hibernate tab** to discard it.
- Choose **Hibernate other tabs** to discard unselected tabs in the current window.
- Use the keyboard shortcut for **Hibernate other tabs** (default: `Ctrl+Shift+U`, or `Command+Shift+U` on macOS).
- Discarded tabs stay in the tab strip and reload when selected.

The active tab cannot be hibernated. **Hibernate other tabs** keeps all highlighted tabs.

## Install

1. Open your browser’s extensions page.
2. Enable **Developer mode**.
3. Select **Load unpacked** and choose this project folder.

To change the keyboard shortcut, open your browser’s extension-shortcuts page.

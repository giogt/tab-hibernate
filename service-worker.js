const HIBERNATE_ID = "hibernate-tab";
const HIBERNATE_OTHERS_ID = "hibernate-other-tabs";

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: HIBERNATE_ID,
      title: "Hibernate tab",
      contexts: ["tab"]
    });

    chrome.contextMenus.create({
      id: HIBERNATE_OTHERS_ID,
      title: "Hibernate other tabs",
      contexts: ["tab"]
    });
  });
});

async function discardTab(tabId) {
  if (tabId == null) return;

  try {
    await chrome.tabs.discard(tabId);
  } catch (error) {
    console.warn(`Could not hibernate tab ${tabId}:`, error.message);
  }
}

async function discardOtherTabs() {
  const tabs = await chrome.tabs.query({ currentWindow: true });

  await Promise.all(
    tabs
      .filter(tab => !tab.highlighted && !tab.discarded)
      .map(tab => discardTab(tab.id))
  );
}

chrome.contextMenus.onClicked.addListener((info, tab) => {
  const targetTabId = info.tabId ?? tab?.id;

  if (info.menuItemId === HIBERNATE_ID) {
    // Active tabs cannot be discarded.
    if (tab?.active || tab?.discarded) return;
    discardTab(targetTabId);
  } else if (info.menuItemId === HIBERNATE_OTHERS_ID) {
    // Keep all highlighted (selected) tabs.
    discardOtherTabs();
  }
});

chrome.commands.onCommand.addListener(command => {
  if (command === "hibernate-other-tabs") {
    // Keep all highlighted (selected) tabs.
    discardOtherTabs();
  }
});

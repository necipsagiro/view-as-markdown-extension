// Namespace Polyfill - Firefox (browser) and Chrome (chrome) compatibility
const runtime = typeof browser !== 'undefined' ? browser : chrome;

runtime.runtime.onInstalled.addListener(() => {
  runtime.contextMenus.create({
    id: 'view-as-markdown',
    title: 'View as Markdown',
    contexts: ['page']
  });
});

runtime.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId !== 'view-as-markdown') return;

  // tab.url is only filled in when the extension has the "tabs" permission or
  // host access to the page, which this extension does not request. The click
  // data always carries pageUrl, so read that first.
  const pageUrl = info.pageUrl || tab?.url;
  if (!pageUrl) return;

  const markdownUrl = `https://into.md/${encodeURIComponent(pageUrl)}`;
  runtime.tabs.create({ url: markdownUrl });
});

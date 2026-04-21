// URLの監視ルール（特定のドメインのみでイベントを発火させる）
const filter = {
  url: [{ hostSuffix: 'gemini.google.com' }]
};

chrome.webNavigation.onBeforeNavigate.addListener((details) => {
  // メインフレーム（ページ全体の読み込み）のみを対象とする
  if (details.frameId !== 0) return;

  const currentUrl = new URL(details.url);

  // 無限ループを防ぐためのチェック（すでに変更済みの場合は処理しない）
  if (currentUrl.pathname.startsWith('/u/1/')) return;

  // URLを変更するロジック（例：パラメータを追加）
  currentUrl.pathname = '/u/1' + currentUrl.pathname;

  const newUrl = currentUrl.href;

  // 新しいURLでタブを更新（リダイレクト）
  chrome.tabs.update(details.tabId, { url: newUrl });

}, filter);
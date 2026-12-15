// ==========================================
// 📖 現場マニュアル用 スクリプト (script.js)
// ==========================================

// 1. アコーディオンの開閉処理（手動タップ時）
function toggleItem(titleEl) {
  const item = titleEl.parentElement;
  const content = titleEl.nextElementSibling;
  const icon = titleEl.querySelector('.toggle-icon');

  // hidden クラスの有無で判断
  const isHidden = content.classList.contains("hidden");

  if (isHidden) {
    // 閉じる ➔ 開く
    content.classList.remove("hidden");
    item.classList.add("open");
    if (icon) icon.innerText = "－";
  } else {
    // 開く ➔ 閉じる
    content.classList.add("hidden");
    item.classList.remove("open");
    if (icon) icon.innerText = "＋";
  }
}



// 2. 検索とマーカー表示＆自動展開
function filterManual() {
  const inputEl = document.getElementById('searchInput');
  const clearBtn = document.getElementById('clearBtn');
  const keyword = inputEl.value.trim();
  const items = document.querySelectorAll('.manual-item');

  // ✕ボタンの表示切り替えと入力欄の右余白確保
  if (keyword.length > 0) {
    clearBtn.classList.remove('hidden');
    inputEl.style.paddingRight = "45px";
  } else {
    clearBtn.classList.add('hidden');
    clearHighlightsAndReset();
    return;
  }

  const regex = new RegExp(`(${escapeRegExp(keyword)})`, 'gi');

  items.forEach(item => {
    const titleTextEl = item.querySelector('.title-text');
    const contentBodyEl = item.querySelector('.content-body');
    const adviceEl = item.querySelector('.manual-advice');
    const contentEl = item.querySelector('.manual-content');
    const iconEl = item.querySelector('.toggle-icon');


    // 初回検索時に元のテキスト（HTML）を保存
    if (!item.dataset.originalTitle) item.dataset.originalTitle = titleTextEl.innerHTML;
    if (contentBodyEl && !item.dataset.originalBody) item.dataset.originalBody = contentBodyEl.innerHTML;
    if (adviceEl && !item.dataset.originalAdvice) item.dataset.originalAdvice = adviceEl.innerHTML;

    const rawTitle = item.dataset.originalTitle;
    const rawBody = contentBodyEl ? item.dataset.originalBody : "";
    const rawAdvice = adviceEl ? item.dataset.originalAdvice : "";

    // HTMLタグを除去したテキストで検索判定
    const fullText = (rawTitle + rawBody + rawAdvice).replace(/<[^>]+>/g, '');

    if (fullText.toLowerCase().includes(keyword.toLowerCase())) {
      item.style.display = "";

      // マーカーのセット（<mark>タグ）
      titleTextEl.innerHTML = rawTitle.replace(regex, '<mark>$1</mark>');
      if (contentBodyEl) contentBodyEl.innerHTML = rawBody.replace(regex, '<mark>$1</mark>');
      if (adviceEl) adviceEl.innerHTML = rawAdvice.replace(regex, '<mark>$1</mark>');

      // 検索ヒット時は自動展開
      item.classList.add("open");
      contentEl.classList.remove("hidden");
      if (iconEl) iconEl.innerText = "－";
    } else {
      item.style.display = "none";
    }
  });
}

// 3. 検索クリア（✕ボタン処理）
function clearSearch() {
  const inputEl = document.getElementById('searchInput');
  inputEl.value = "";
  document.getElementById('clearBtn').classList.add('hidden');
  clearHighlightsAndReset();
}

// 4. 初期状態（閉じ状態）に戻す
function clearHighlightsAndReset() {
  const items = document.querySelectorAll('.manual-item');
  items.forEach(item => {
    item.style.display = "";

    const titleTextEl = item.querySelector('.title-text');
    const contentBodyEl = item.querySelector('.content-body');
    const adviceEl = item.querySelector('.manual-advice');
    const contentEl = item.querySelector('.manual-content');
    const iconEl = item.querySelector('.toggle-icon');

    if (item.dataset.originalTitle) titleTextEl.innerHTML = item.dataset.originalTitle;
    if (contentBodyEl && item.dataset.originalBody) contentBodyEl.innerHTML = item.dataset.originalBody;
    if (adviceEl && item.dataset.originalAdvice) adviceEl.innerHTML = item.dataset.originalAdvice;
    

    // 検索を消した時は全閉じに戻す
    item.classList.remove("open");
    contentEl.classList.add("hidden");
    if (iconEl) iconEl.innerText = "＋";
  });
}

// 5. 正規表現の特殊文字エスケープ処理
function escapeRegExp(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
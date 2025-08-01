const editor = document.getElementById("css-editor");
const applyBtn = document.getElementById("apply");
const clearBtn = document.getElementById("clear");

const getTab = () => new Promise(resolve => {
  chrome.tabs.query({ active: true, currentWindow: true }, tabs => resolve(tabs[0]));
});

const applyCSS = async () => {
  const tab = await getTab();
  const css = editor.value;
  chrome.scripting.insertCSS({
    target: { tabId: tab.id },
    css: css
  });
  chrome.storage.local.set({ [tab.url]: css });
};

const clearCSS = async () => {
  const tab = await getTab();
  chrome.scripting.removeCSS({ target: { tabId: tab.id } });
  editor.value = "";
  chrome.storage.local.remove(tab.url);
};

const loadSavedCSS = async () => {
  const tab = await getTab();
  chrome.storage.local.get(tab.url, result => {
    if (result[tab.url]) {
      editor.value = result[tab.url];
    }
  });
};

applyBtn.addEventListener("click", applyCSS);
clearBtn.addEventListener("click", clearCSS);
window.addEventListener("DOMContentLoaded", loadSavedCSS);
    
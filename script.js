// SPA-вкладки + “свернуть всё” для дерева.
// Никаких игр, счётов, тестов — чисто информативно и удобно.

document.addEventListener("click", (e) => {
  const tabBtn = e.target.closest(".tab");
  if (tabBtn) {
    setTab(tabBtn.dataset.tab);
    return;
  }

  const resetBtn = e.target.closest("#btn-reset-tree");
  if (resetBtn) {
    collapseAlgoTree();
  }
});

function setTab(key) {
  document.querySelectorAll(".tab").forEach(btn => {
    btn.classList.toggle("is-active", btn.dataset.tab === key);
  });

  document.querySelectorAll(".panel").forEach(panel => {
    panel.classList.toggle("is-active", panel.dataset.panel === key);
  });
}

function collapseAlgoTree() {
  const tree = document.getElementById("algoTree");
  if (!tree) return;
  tree.querySelectorAll("details").forEach(d => d.removeAttribute("open"));
}

// На старте — вкладка "Учимся"
setTab("learn");
(() => {
  const storageKey = "ari.savedNotes.v1";
  const cards = [...document.querySelectorAll("[data-note]")];
  const filters = [...document.querySelectorAll("[data-filter]")];
  const saveButtons = [...document.querySelectorAll("[data-save]")];
  const status = document.querySelector("#note-status");
  const empty = document.querySelector(".note-empty");
  const savedCount = document.querySelector("#saved-count");
  const knownNotes = new Set(cards.map(({ dataset }) => dataset.note));

  let selected = "all";
  let saved = new Set();
  let notice = "";

  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
    if (Array.isArray(stored)) {
      saved = new Set(stored.filter((id) => knownNotes.has(id)));
    } else {
      notice = "저장 목록을 읽지 못했어요. 향을 다시 저장할 수 있어요.";
    }
  } catch {
    notice = "저장 목록을 불러오지 못했어요.";
  }

  function render(message = "") {
    let visible = 0;

    for (const card of cards) {
      const { note } = card.dataset;
      const matches = selected === "all" || saved.has(note);
      card.hidden = !matches;
      if (matches) visible += 1;
    }

    for (const filter of filters) {
      filter.setAttribute("aria-pressed", String(filter.dataset.filter === selected));
    }

    for (const button of saveButtons) {
      const isSaved = saved.has(button.dataset.save);
      button.textContent = isSaved ? "저장됨" : "저장";
      button.setAttribute("aria-pressed", String(isSaved));
    }

    empty.hidden = selected !== "saved" || visible > 0;
    savedCount.textContent = String(saved.size);
    status.textContent = [message, `향 ${visible}개`].filter(Boolean).join(" ");
  }

  function select(filter) {
    selected = filter;
    render();
  }

  for (const filter of filters) {
    filter.addEventListener("click", () => select(filter.dataset.filter));
  }

  document.querySelector("[data-show-all]").addEventListener("click", () => {
    select("all");
    filters[0].focus();
  });

  for (const button of saveButtons) {
    button.hidden = false;
    button.addEventListener("click", () => {
      const id = button.dataset.save;
      const wasSaved = saved.has(id);
      const next = new Set(saved);

      if (wasSaved) next.delete(id);
      else next.add(id);

      try {
        localStorage.setItem(storageKey, JSON.stringify([...next]));
      } catch {
        render("저장 상태를 바꾸지 못했어요. 브라우저의 저장 설정을 확인한 뒤 다시 시도해 주세요.");
        return;
      }

      saved = next;
      const name = button.closest("[data-note]").querySelector(".note-name").textContent;
      render(wasSaved ? `${name} 저장을 취소했어요.` : `${name}을(를) 저장했어요.`);

      if (selected === "saved" && wasSaved) {
        filters.find((filter) => filter.dataset.filter === "saved").focus();
      }
    });
  }

  document.querySelector(".note-tools").hidden = false;
  render(notice);
})();

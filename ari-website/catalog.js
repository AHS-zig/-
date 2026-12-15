(() => {
  const tools = document.querySelector(".catalog-tools");
  const filters = [...tools.querySelectorAll("[data-product-filter]")];
  const search = tools.querySelector("#product-search");
  const status = tools.querySelector("#product-status");
  const empty = document.querySelector(".catalog-empty");
  const products = [...document.querySelectorAll("[data-product-category]")].map((card) => ({
    card,
    category: card.dataset.productCategory,
    keywords: card.textContent.normalize("NFC").toLocaleLowerCase("ko"),
  }));

  let category = "all";

  function render() {
    const terms = search.value.trim().normalize("NFC").toLocaleLowerCase("ko").split(/\s+/).filter(Boolean);
    let visible = 0;

    for (const product of products) {
      const matches = (category === "all" || category === product.category)
        && terms.every((term) => product.keywords.includes(term));
      product.card.hidden = !matches;
      if (matches) visible += 1;
    }

    for (const filter of filters) {
      filter.setAttribute("aria-pressed", String(filter.dataset.productFilter === category));
    }

    status.textContent = `제품 ${visible}개`;
    empty.hidden = visible > 0;
  }

  for (const filter of filters) {
    filter.addEventListener("click", () => {
      category = filter.dataset.productFilter;
      render();
    });
  }

  search.addEventListener("input", render);
  document.querySelector("[data-reset-products]").addEventListener("click", () => {
    search.value = "";
    category = "all";
    render();
    filters[0].focus();
  });

  render();
  tools.hidden = false;
})();

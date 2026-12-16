(() => {
  const hero = document.querySelector(".hero");
  const photo = hero.querySelector("[data-hero-photo]");
  const title = hero.querySelector("[data-hero-title]");
  const copy = hero.querySelector("[data-hero-copy]");
  const sizes = hero.querySelector("[data-hero-sizes]");
  const controls = [...hero.querySelectorAll("[data-hero-variant]")];
  const variants = {
    a: {
      src: "assets/lane.webp",
      alt: "",
      title: "비 갠 돌담",
      copy: "손끝으로 비빈 유자 껍질의 산뜻함으로 시작합니다. 젖은 돌담의 서늘함을 지나, 삼나무 향이 차분히 남습니다.",
    },
    b: {
      src: "assets/set.webp",
      alt: "아이보리 상자와 두 가지 크기의 ARI 병이 담긴 선물세트",
      title: "비 갠 돌담 세트",
      copy: "젖은 현무암을 닮은 차콜 트레이에, 연한 금빛 액상이 비치는 투명 유리병 두 개를 담았습니다.",
    },
  };

  function selectVariant(variant) {
    const content = variants[variant];
    hero.dataset.variant = variant;
    photo.src = content.src;
    photo.alt = content.alt;
    title.textContent = content.title;
    copy.textContent = content.copy;
    sizes.hidden = variant !== "b";

    for (const control of controls) {
      control.setAttribute("aria-pressed", String(control.dataset.heroVariant === variant));
    }
  }

  for (const control of controls) {
    control.addEventListener("click", () => selectVariant(control.dataset.heroVariant));
  }
})();

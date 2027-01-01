function initClassFilters() {
  const root = document.querySelector("[data-class-filter]");
  if (!root) {
    return;
  }

  const cards = Array.from(document.querySelectorAll(".class-card"));
  const empty = root.querySelector("[data-filter-empty]");
  const active = {age: "", discipline: ""};

  const apply = () => {
    let visible = 0;
    cards.forEach((card) => {
      const matchesAge = !active.age || card.dataset.age === active.age;
      const matchesDiscipline = !active.discipline || card.dataset.discipline === active.discipline;
      const show = matchesAge && matchesDiscipline;
      card.hidden = !show;
      if (show) {
        visible += 1;
      }
    });
    if (empty) {
      empty.hidden = visible !== 0;
    }
  };

  root.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      const group = button.dataset.filter;
      const value = button.dataset.value || "";
      active[group] = value;
      root.querySelectorAll(`[data-filter="${group}"]`).forEach((btn) => {
        const isActive = (btn.dataset.value || "") === value;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });
      apply();
    });
  });
}

export default initClassFilters;

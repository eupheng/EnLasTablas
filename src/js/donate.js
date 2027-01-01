function initDonate() {
  const form = document.querySelector("[data-donate-form]");
  if (!form) {
    return;
  }

  const baseField = form.querySelector("[data-donate-base]");
  const base = baseField ? baseField.dataset.donateBase : "";
  const radios = Array.from(form.querySelectorAll("[data-donate-amount]"));
  const monthly = form.querySelector("[data-donate-monthly]");
  const summary = form.querySelector("[data-donate-summary]");
  const link = form.querySelector("[data-donate-link]");

  if (!radios.length || !link || !base) {
    return;
  }

  const update = () => {
    const selected = radios.find((radio) => radio.checked);
    const amount = selected ? selected.value : "";
    const labelEl = selected ? selected.closest("label").querySelector(".donate-option__label") : null;
    const label = labelEl ? labelEl.textContent.trim() : "";
    const isMonthly = Boolean(monthly && monthly.checked);

    if (summary) {
      const isEs = (document.documentElement.lang || "en").startsWith("es");
      summary.textContent = isEs
        ? `Seleccionado: $${amount} ${isMonthly ? "mensual" : "una vez"} — ${label}`
        : `Selected: $${amount} ${isMonthly ? "monthly" : "one-time"} — ${label}`;
    }

    try {
      const url = new URL(base, window.location.origin);
      url.searchParams.set("amount", amount);
      url.searchParams.set("frequency", isMonthly ? "monthly" : "one-time");
      link.href = url.toString();
    } catch (error) {
      link.href = base;
    }
  };

  radios.forEach((radio) => radio.addEventListener("change", update));
  if (monthly) {
    monthly.addEventListener("change", update);
  }
  update();
}

export default initDonate;

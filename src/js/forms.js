function initForms() {
  const forms = Array.from(document.querySelectorAll("[data-ajax-form]"));
  if (!forms.length) {
    return;
  }

  forms.forEach((form) => {
    const status = form.querySelector("[data-form-status]");
    const errorEl = form.querySelector("[data-form-error]");
    const submit = form.querySelector("button[type=submit]");
    const lang = document.documentElement.lang || "en";
    const isEs = lang.startsWith("es");
    const successText = isEs
      ? "¡Gracias! Recibimos tu mensaje y te contactaremos pronto."
      : "Thank you! We received your message and will be in touch soon.";
    const errorText = isEs
      ? "Algo salió mal. Por favor llama al (773) 805-4325."
      : "Something went wrong. Please call us at (773) 805-4325.";

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) {
        return;
      }

      if (status) {
        status.hidden = true;
      }
      if (errorEl) {
        errorEl.hidden = true;
      }
      if (submit) {
        submit.disabled = true;
      }

      const body = new URLSearchParams(new FormData(form)).toString();

      fetch("/", {
        method: "POST",
        headers: {"Content-Type": "application/x-www-form-urlencoded"},
        body
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error(`Form submission failed: ${response.status}`);
          }
          form.reset();
          if (status) {
            status.textContent = successText;
            status.hidden = false;
          }
        })
        .catch(() => {
          if (errorEl) {
            errorEl.textContent = errorText;
            errorEl.hidden = false;
          }
        })
        .finally(() => {
          if (submit) {
            submit.disabled = false;
          }
        });
    });
  });
}

export default initForms;

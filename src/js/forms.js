function initForms() {
  const forms = Array.from(document.querySelectorAll("[data-ajax-form]"));
  if (!forms.length) {
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const classParam = params.get("class");

  forms.forEach((form) => {
    const status = form.querySelector("[data-form-status]");
    const errorEl = form.querySelector("[data-form-error]");
    const submit = form.querySelector("button[type=submit]");
    const classSelect = form.querySelector("[data-class-select]");
    const classPrefill = form.querySelector("[data-class-prefill]");
    const successText = form.dataset.success || "Thank you! We received your message and will be in touch soon.";
    const sendErrorText = form.dataset.error || "Something went wrong. Please call us at (773) 805-4325.";
    const invalidText = form.dataset.invalid || "Please correct the marked fields.";

    if (classParam && classSelect) {
      const option = Array.from(classSelect.options).find((opt) => opt.value === classParam);
      if (option) {
        classSelect.value = classParam;
        if (classPrefill) {
          classPrefill.value = option.textContent.trim();
        }
      }
    }

    if (classSelect && classPrefill) {
      classSelect.addEventListener("change", () => {
        const option = classSelect.options[classSelect.selectedIndex];
        classPrefill.value = classSelect.value && option ? option.textContent.trim() : "";
      });
    }

    const clearFieldError = (field) => {
      field.removeAttribute("aria-invalid");
    };
    form.querySelectorAll("input, select, textarea").forEach((field) => {
      field.addEventListener("input", () => clearFieldError(field));
      field.addEventListener("change", () => clearFieldError(field));
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (status) {
        status.hidden = true;
      }
      if (errorEl) {
        errorEl.hidden = true;
      }

      if (!form.reportValidity()) {
        const invalid = form.querySelector(":invalid");
        if (invalid) {
          invalid.setAttribute("aria-invalid", "true");
          invalid.focus();
        }
        form.querySelectorAll(":invalid").forEach((field) => field.setAttribute("aria-invalid", "true"));
        if (errorEl) {
          errorEl.textContent = invalidText;
          errorEl.hidden = false;
        }
        return;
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
          if (classPrefill) {
            classPrefill.value = "";
          }
          if (status) {
            status.textContent = successText;
            status.hidden = false;
          }
        })
        .catch(() => {
          if (errorEl) {
            errorEl.textContent = sendErrorText;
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

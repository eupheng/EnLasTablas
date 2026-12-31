import {
  acceptInvite,
  AuthError,
  getUser,
  handleAuthCallback,
  login,
  MissingIdentityError,
  requestPasswordRecovery,
  updateUser
} from "@netlify/identity";

const ADMIN_URL = "/admin/";

function describeError(error) {
  if (error instanceof MissingIdentityError) {
    return "Sign in is not available right now. Netlify Identity could not be reached.";
  }

  if (error instanceof AuthError) {
    switch (error.status) {
      case 401:
        return "Invalid email or password.";
      case 403:
        return "Signups are not allowed. Ask an administrator for an invitation.";
      case 404:
        return "We could not find an account for that email address.";
      case 422:
        return error.message || "Please check the information you entered.";
      case 429:
        return "Too many attempts. Please wait a few minutes and try again.";
      default:
        return error.message || "Something went wrong. Please try again.";
    }
  }

  return "Something went wrong. Please try again.";
}

function initSignIn() {
  const openButton = document.querySelector("[data-signin-open]");
  const dialog = document.querySelector("[data-signin-dialog]");

  if (!openButton || !dialog) {
    return;
  }

  const form = dialog.querySelector("[data-signin-form]");
  const closeButton = dialog.querySelector("[data-signin-close]");
  const title = dialog.querySelector("[data-signin-title]");
  const description = dialog.querySelector("[data-signin-description]");
  const emailField = dialog.querySelector("[data-signin-email-field]");
  const emailInput = dialog.querySelector("#signin-email");
  const passwordLabel = dialog.querySelector("[data-signin-password-label]");
  const passwordInput = dialog.querySelector("#signin-password");
  const errorMessage = dialog.querySelector("[data-signin-error]");
  const successMessage = dialog.querySelector("[data-signin-message]");
  const submitButton = dialog.querySelector("[data-signin-submit]");
  const links = dialog.querySelector("[data-signin-links]");
  const forgotButton = dialog.querySelector("[data-signin-forgot]");
  const note = dialog.querySelector("[data-signin-note]");

  const state = {
    mode: "login",
    token: null
  };

  function clearFeedback() {
    errorMessage.hidden = true;
    errorMessage.textContent = "";
    successMessage.hidden = true;
    successMessage.textContent = "";
  }

  function showError(message) {
    successMessage.hidden = true;
    errorMessage.textContent = message;
    errorMessage.hidden = false;
  }

  function showMessage(message) {
    errorMessage.hidden = true;
    successMessage.textContent = message;
    successMessage.hidden = false;
  }

  function setBusy(busy) {
    submitButton.disabled = busy;
  }

  function setMode(mode, token) {
    state.mode = mode;
    state.token = token || null;
    clearFeedback();
    setBusy(false);

    const isLogin = mode === "login";
    const isForgot = mode === "forgot";
    const isInvite = mode === "invite";
    const isRecovery = mode === "recovery";

    emailField.hidden = !(isLogin || isForgot);
    emailInput.required = isLogin || isForgot;
    passwordInput.closest(".signin-field").hidden = isForgot;
    passwordInput.required = isLogin || isInvite || isRecovery;
    passwordInput.value = "";
    passwordInput.autocomplete = isLogin ? "current-password" : "new-password";
    passwordLabel.textContent = isLogin ? "Password" : "New password";
    links.hidden = !isLogin;
    note.hidden = !isLogin;

    if (isLogin) {
      title.textContent = "Sign in to the CMS";
      description.textContent = "Use the email address and password from your invitation.";
      submitButton.textContent = "Sign in";
    } else if (isForgot) {
      title.textContent = "Reset your password";
      description.textContent = "Enter your email address and we will send you a link to reset your password.";
      submitButton.textContent = "Send reset link";
    } else if (isInvite) {
      title.textContent = "Accept your invitation";
      description.textContent = "Create a password to activate your editor account.";
      submitButton.textContent = "Activate account";
    } else if (isRecovery) {
      title.textContent = "Choose a new password";
      description.textContent = "Enter a new password for your editor account.";
      submitButton.textContent = "Update password";
    }
  }

  function openDialog(mode, token) {
    form.reset();
    setMode(mode, token);

    if (!dialog.open) {
      dialog.showModal();
    }

    if (emailField.hidden) {
      passwordInput.focus();
    } else {
      emailInput.focus();
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    clearFeedback();

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if ((state.mode === "login" || state.mode === "forgot") && !email) {
      showError("Please enter your email address.");
      emailInput.focus();
      return;
    }

    if (state.mode !== "forgot" && !password) {
      showError("Please enter your password.");
      passwordInput.focus();
      return;
    }

    setBusy(true);

    try {
      if (state.mode === "login") {
        await login(email, password);
        window.location.href = ADMIN_URL;
      } else if (state.mode === "forgot") {
        await requestPasswordRecovery(email);
        showMessage("Check your email for a link to reset your password.");
      } else if (state.mode === "invite") {
        await acceptInvite(state.token, password);
        window.location.href = ADMIN_URL;
      } else if (state.mode === "recovery") {
        await updateUser({password});
        window.location.href = ADMIN_URL;
      }
    } catch (error) {
      showError(describeError(error));
    } finally {
      setBusy(false);
    }
  }

  async function processAuthCallback() {
    try {
      const result = await handleAuthCallback();

      if (!result) {
        return false;
      }

      if (result.type === "invite") {
        openDialog("invite", result.token);
        return true;
      }

      if (result.type === "recovery") {
        openDialog("recovery");
        return true;
      }

      if (result.type === "confirmation" || result.type === "oauth" || result.type === "email_change") {
        window.location.href = ADMIN_URL;
        return true;
      }
    } catch (error) {
      openDialog("login");
      showError(describeError(error));
      return true;
    }

    return false;
  }

  openButton.addEventListener("click", () => {
    if (openButton.dataset.signedIn === "true") {
      window.location.href = ADMIN_URL;
      return;
    }

    openDialog("login");
  });

  closeButton.addEventListener("click", () => dialog.close());

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });

  forgotButton.addEventListener("click", () => {
    setMode("forgot");
    emailInput.focus();
  });

  form.addEventListener("submit", handleSubmit);

  processAuthCallback().then((handled) => {
    if (handled) {
      return;
    }

    return getUser().then((user) => {
      if (user) {
        openButton.textContent = "Open CMS";
        openButton.dataset.signedIn = "true";
      }
    });
  });
}

export default initSignIn;

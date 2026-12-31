import {
  acceptInvite,
  confirmEmail,
  getUser,
  handleAuthCallback,
  login,
  MissingIdentityError,
  recoverPassword,
  requestPasswordRecovery,
  verifyEmailChange
} from "@netlify/identity";

const ADMIN_URL = "/admin/";
const AUTH_TOKEN_KEYS = [
  "invite_token",
  "recovery_token",
  "confirmation_token",
  "email_change_token",
  "access_token"
];

function readAuthToken(key) {
  const sources = [
    window.location.hash.replace(/^#\/?/, ""),
    window.location.search.replace(/^\?/, "")
  ];

  for (const source of sources) {
    if (!source) {
      continue;
    }

    const value = new URLSearchParams(source).get(key);
    if (value) {
      return value;
    }
  }

  return null;
}

function findAuthToken() {
  for (const key of AUTH_TOKEN_KEYS) {
    const token = readAuthToken(key);
    if (token) {
      return {key, token};
    }
  }

  return null;
}

function clearAuthUrl() {
  const url = new URL(window.location.href);
  url.hash = "";

  for (const key of AUTH_TOKEN_KEYS) {
    url.searchParams.delete(key);
  }

  window.history.replaceState(null, "", url.pathname + url.search);
}

function getErrorStatus(error) {
  if (error && typeof error.status === "number") {
    return error.status;
  }

  const cause = error && error.cause;
  if (cause && typeof cause.status === "number") {
    return cause.status;
  }

  if (cause && cause.json) {
    if (typeof cause.json.code === "number") {
      return cause.json.code;
    }
  }

  return undefined;
}

function getErrorMessage(error) {
  if (error && error.message) {
    return error.message;
  }

  const cause = error && error.cause;
  if (cause && cause.json && cause.json.msg) {
    return cause.json.msg;
  }

  return "";
}

function needsInvitePassword(error) {
  return /invited users must specify a password/i.test(getErrorMessage(error));
}

function describeError(error, context) {
  if (error instanceof MissingIdentityError) {
    return "Sign in is not available right now. Netlify Identity could not be reached.";
  }

  const status = getErrorStatus(error);
  const message = getErrorMessage(error);
  const isInvite = context === "invite";
  const isRecovery = context === "recovery";

  if (status === 400 || status === 401) {
    return "Invalid email or password.";
  }

  if (status === 403) {
    return "Signups are not allowed. Ask an administrator for an invitation.";
  }

  if (status === 404) {
    if (isInvite) {
      return "This invitation link is no longer valid. Ask an administrator to send a new invitation.";
    }

    if (isRecovery) {
      return "This password reset link is no longer valid. Request a new reset email.";
    }

    return "Invalid email or password.";
  }

  if (status === 422) {
    return message || "Please check the information you entered.";
  }

  if (status === 429) {
    return "Too many attempts. Please wait a few minutes and try again.";
  }

  if (/no user found with that email|invalid_grant|invalid.*password/i.test(message)) {
    if (isInvite) {
      return "This invitation link is no longer valid. Ask an administrator to send a new invitation.";
    }

    if (isRecovery) {
      return "This password reset link is no longer valid. Request a new reset email.";
    }

    return "Invalid email or password.";
  }

  if (/user not found/i.test(message)) {
    if (isInvite) {
      return "This invitation link is no longer valid. Ask an administrator to send a new invitation.";
    }

    if (isRecovery) {
      return "This password reset link is no longer valid. Request a new reset email.";
    }

    return "Invalid email or password.";
  }

  return message || "Something went wrong. Please try again.";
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

    if ((state.mode === "invite" || state.mode === "recovery") && !state.token) {
      showError(
        state.mode === "invite"
          ? "This invitation link is no longer valid. Ask an administrator to send a new invitation."
          : "This password reset link is no longer valid. Request a new reset email."
      );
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
        await recoverPassword(state.token, password);
        window.location.href = ADMIN_URL;
      }
    } catch (error) {
      showError(describeError(error, state.mode));
    } finally {
      setBusy(false);
    }
  }

  async function processAuthCallback() {
    const auth = findAuthToken();

    if (!auth) {
      return false;
    }

    if (auth.key === "invite_token") {
      clearAuthUrl();
      openDialog("invite", auth.token);
      return true;
    }

    if (auth.key === "recovery_token") {
      clearAuthUrl();
      openDialog("recovery", auth.token);
      return true;
    }

    try {
      const inHash = Boolean(readAuthTokenFromHash(auth.key, auth.token));

      if (inHash) {
        const result = await handleAuthCallback();

        if (!result) {
          return false;
        }

        if (result.type === "invite") {
          openDialog("invite", result.token);
          return true;
        }

        if (result.type === "recovery") {
          openDialog("recovery", result.token);
          return true;
        }

        if (result.type === "confirmation" || result.type === "oauth" || result.type === "email_change") {
          window.location.href = ADMIN_URL;
          return true;
        }
      } else if (auth.key === "confirmation_token") {
        await confirmEmail(auth.token);
        clearAuthUrl();
        window.location.href = ADMIN_URL;
        return true;
      } else if (auth.key === "email_change_token") {
        await verifyEmailChange(auth.token);
        clearAuthUrl();
        window.location.href = ADMIN_URL;
        return true;
      }
    } catch (error) {
      if (needsInvitePassword(error)) {
        clearAuthUrl();
        openDialog("invite", auth.token);
        return true;
      }

      openDialog("login");
      showError(describeError(error));
      return true;
    }

    return false;
  }

  function readAuthTokenFromHash(key, expectedToken) {
    const hash = window.location.hash.replace(/^#\/?/, "");
    if (!hash) {
      return null;
    }

    const token = new URLSearchParams(hash).get(key);
    return token === expectedToken ? token : null;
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

const successMessage = "You're on the list.";
const errorMessage = "That didn't work. Try again in a minute.";

for (const form of document.querySelectorAll("form[data-endpoint]")) {
  const email = form.elements.email;
  const trap = form.elements.website;
  const button = form.querySelector('button[type="submit"]');
  const status = form.querySelector('[role="status"]');

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (button.disabled) return;
    if (!email.validity.valid) {
      email.setAttribute("aria-invalid", "true");
      status.textContent = "Enter a valid email.";
      email.focus();
      return;
    }
    email.removeAttribute("aria-invalid");
    status.textContent = "";

    if (trap.value) {
      status.textContent = successMessage;
      return;
    }

    const endpoint = form.dataset.endpoint.trim();
    if (!endpoint) {
      status.textContent = errorMessage;
      return;
    }

    button.disabled = true;
    email.readOnly = true;
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.value.trim(), source: "site", consent: "waitlist-v1" })
      });
      if (!response.ok) throw new Error("Waitlist request failed");
      form.reset();
      status.textContent = successMessage;
    } catch {
      status.textContent = errorMessage;
    } finally {
      email.readOnly = false;
      button.disabled = false;
    }
  });

  email.addEventListener("input", () => {
    email.removeAttribute("aria-invalid");
    status.textContent = "";
  });
}

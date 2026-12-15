(() => {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("contact-status");
  if (!form || !status) return;

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();
    const consent = form.elements.consent.checked;

    if (!name || !email || !message) {
      status.textContent = "Please fill in every field.";
      return;
    }
    if (!emailPattern.test(email)) {
      status.textContent = "Please enter a valid email address.";
      form.elements.email.focus();
      return;
    }
    if (!consent) {
      status.textContent = "Please accept the privacy note.";
      form.elements.consent.focus();
      return;
    }

    // No server: nothing is sent or stored.
    form.reset();
    status.textContent = `Thank you, ${name}. This demo form does not send anything.`;
  });
})();

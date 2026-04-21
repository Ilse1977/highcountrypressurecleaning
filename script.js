const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2
  }
);

document.querySelectorAll(".reveal").forEach((element) => {
  observer.observe(element);
});

document.querySelector(".contact-form")?.addEventListener("submit", (event) => {
  event.preventDefault();

  const form = event.currentTarget;
  const button = form.querySelector("button");

  if (!button) {
    return;
  }

  const formData = new FormData(form);
  const name = (formData.get("name") || "").toString().trim();
  const phone = (formData.get("phone") || "").toString().trim();
  const service = (formData.get("service") || "").toString().trim();
  const details = (formData.get("details") || "").toString().trim();

  const message = [
    "Hello, I would like a quote from High Country Pressure Cleaning and Lawn.",
    "",
    `Name: ${name || "Not provided"}`,
    `Phone: ${phone || "Not provided"}`,
    `Service needed: ${service || "Not provided"}`,
    `Project details: ${details || "Not provided"}`
  ].join("\n");

  const whatsappUrl = `https://wa.me/19704042735?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank", "noopener");
});

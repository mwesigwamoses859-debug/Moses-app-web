"use strict";
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("quick-whatsapp-enquiry");
  if (!form) return;
  const serviceField = form.elements.namedItem("service");
  const requestedService = new URLSearchParams(window.location.search).get("service") || "";
  const requestLabel = requestedService.toLowerCase();
  const preset = requestLabel.includes("website")
    ? "Website development"
    : requestLabel.includes("passport")
      ? "Passport application or appointment help"
      : requestLabel.includes("training") || requestLabel.includes("excel") || requestLabel.includes("course")
        ? "Computer or digital skills training"
        : requestLabel.includes("computer") || requestLabel.includes("repair") || requestLabel.includes("support")
          ? "Computer repair or IT support"
          : "";
  if (preset && serviceField) serviceField.value = preset;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const name = String(values.get("name") || "").trim();
    const service = String(values.get("service") || "").trim();
    const area = String(values.get("area") || "").trim();
    const details = String(values.get("details") || "").trim();
    const lines = [
      "Hello MosesTechFix, my name is " + name + ".",
      "I am enquiring about: " + service + ".",
      area ? "My area is: " + area + "." : "",
      "My request: " + details
    ].filter(Boolean);
    window.location.assign("https://wa.me/256708262179?text=" + encodeURIComponent(lines.join("\n")));
  });
});

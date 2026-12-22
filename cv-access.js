const cvDialog = document.getElementById("cv-dialog");
const openCvButton = document.getElementById("open-cv");
const closeCvButton = document.getElementById("close-cv-dialog");
const cvDialogTitle = document.getElementById("cv-dialog-title");
const cvAccessContent = document.getElementById("cv-access-content");
const accessForm = document.getElementById("cv-access-form");
const emailInput = document.getElementById("visitor-email");
const submitButton = document.getElementById("submit-cv-access");
const accessStatus = document.getElementById("access-status");
const cvViewer = document.getElementById("cv-viewer");
const cvFrame = document.getElementById("cv-frame");
const cvUrl = cvDialog.dataset.cvUrl || "cv.pdf";
const cvFallbackLink = document.querySelector(".cv-fallback a");
cvFallbackLink.href = cvUrl;

const emailJsConfig = {
  publicKey: "jFFP5dz-PazhM2Jc_",
  serviceId: "amen-smtp",
  templateId: "template_k16l0uc",
};

const emailJsConfigured = Object.values(emailJsConfig).every(
  (value) => value && !value.startsWith("YOUR_"),
);

if (emailJsConfigured && window.emailjs) {
  window.emailjs.init({
    publicKey: emailJsConfig.publicKey,
    blockHeadless: true,
    limitRate: { id: "cv-access-notification", throttle: 10000 },
  });
}

function resetCvDialog() {
  accessStatus.textContent = "";
  cvAccessContent.hidden = false;
  cvViewer.hidden = true;
  cvDialog.classList.remove("showing-cv");
  cvDialogTitle.textContent = "View my CV";
  emailInput.value = "";
  submitButton.disabled = false;
  submitButton.textContent = "Send request & view CV";
  cvFrame.src = "about:blank";
}

openCvButton.addEventListener("click", () => {
  resetCvDialog();
  cvDialog.showModal();
  emailInput.focus();
});

closeCvButton.addEventListener("click", () => cvDialog.close());
cvDialog.addEventListener("close", () => {
  cvFrame.src = "about:blank";
});

accessForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!emailInput.value.trim() || !emailInput.checkValidity()) {
    emailInput.reportValidity();
    return;
  }

  if (!emailJsConfigured || !window.emailjs) {
    accessStatus.textContent =
      "Email notifications are not configured yet. Add your EmailJS IDs and public key to cv-access.js.";
    return;
  }

  const email = emailInput.value.trim();
  submitButton.disabled = true;
  submitButton.textContent = "Sending request...";
  accessStatus.textContent = "";

  window.emailjs
    .send(
      emailJsConfig.serviceId,
      emailJsConfig.templateId,
      { visitor_email: email },
    )
    .then(() => {
      cvAccessContent.hidden = true;
      cvViewer.hidden = false;
      cvDialog.classList.add("showing-cv");
      cvDialogTitle.textContent = "My CV";
      cvFrame.src = new URL(cvUrl, document.baseURI).href;
    })
    .catch((error) => {
      console.error("EmailJS notification failed:", error);
      const detail =
        error && typeof error.text === "string" ? ` ${error.text}` : "";
      accessStatus.textContent =
        `The notification could not be sent, so the CV was not opened.${detail}`;
    })
    .finally(() => {
      submitButton.disabled = false;
      submitButton.textContent = "Send request & view CV";
    });
});

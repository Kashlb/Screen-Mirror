const tabs = [...document.querySelectorAll(".tab")];
const ipadPanel = document.querySelector("#ipad-panel");
const macPanel = document.querySelector("#mac-panel");
const pinInput = document.querySelector("#pin");
const statusText = document.querySelector("#status");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const isMac = tab.dataset.mode === "mac";
    tabs.forEach((item) => {
      const selected = item === tab;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-selected", String(selected));
    });
    ipadPanel.hidden = isMac;
    macPanel.hidden = !isMac;
  });
});

pinInput.addEventListener("input", () => {
  pinInput.value = pinInput.value.replace(/\D/g, "").slice(0, 6);
});

document.querySelector("#connect").addEventListener("click", () => {
  const pin = pinInput.value.trim();
  if (!/^\d{6}$/.test(pin)) {
    statusText.textContent = "Enter all 6 digits from the Mac companion.";
    return;
  }
  statusText.textContent = "The pairing service and Mac companion are not connected yet. This PIN has not been sent anywhere.";
});

document.querySelector("#mac-info").addEventListener("click", () => {
  alert("A native macOS companion is required to create a real extended display. The web page cannot add a virtual display by itself.");
});
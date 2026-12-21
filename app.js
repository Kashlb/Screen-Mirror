const tabs = [...document.querySelectorAll(".tab")];
const macPanel = document.querySelector("#mac-panel");
const ipadPanel = document.querySelector("#ipad-panel");
const startButton = document.querySelector("#start-share");
const stopButton = document.querySelector("#stop-share");
const macStatus = document.querySelector("#mac-status");
const ipadStatus = document.querySelector("#ipad-status");
const pinInput = document.querySelector("#pin");
const pinArea = document.querySelector("#mac-pin-area");
const pinDisplay = document.querySelector("#mac-pin");
const localPreview = document.querySelector("#local-preview");
const remoteVideo = document.querySelector("#remote-video");
const viewerWrap = document.querySelector("#viewer-wrap");

let peer = null;
let screenStream = null;
let activeCall = null;
let currentPin = null;

function setMode(mode) {
  tabs.forEach(tab => {
    const selected = tab.dataset.mode === mode;
    tab.classList.toggle("active", selected);
    tab.setAttribute("aria-selected", String(selected));
  });
  macPanel.hidden = mode !== "mac";
  ipadPanel.hidden = mode !== "ipad";
}
tabs.forEach(tab => tab.addEventListener("click", () => setMode(tab.dataset.mode)));

function makePin() {
  return String(Math.floor(100000 + Math.random() * 900000));
}
function closePeer() {
  if (activeCall) { activeCall.close(); activeCall = null; }
  if (peer) { peer.destroy(); peer = null; }
}
function stopSharing(message = "Screen sharing stopped.") {
  if (screenStream) screenStream.getTracks().forEach(track => track.stop());
  screenStream = null;
  localPreview.srcObject = null;
  localPreview.hidden = true;
  closePeer();
  pinArea.hidden = true;
  stopButton.disabled = true;
  startButton.disabled = false;
  macStatus.textContent = message;
}

startButton.addEventListener("click", async () => {
  if (!navigator.mediaDevices?.getDisplayMedia || !window.Peer) {
    macStatus.textContent = "This browser does not support screen sharing or the connection library failed to load.";
    return;
  }
  startButton.disabled = true;
  macStatus.textContent = "Choose a screen or window in the browser permission prompt…";
  try {
    screenStream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: false });
    localPreview.srcObject = screenStream;
    localPreview.hidden = false;
    currentPin = makePin();
    pinDisplay.textContent = currentPin;
    pinArea.hidden = false;
    stopButton.disabled = false;
    peer = new Peer("screenmirror-" + currentPin);
    peer.on("open", () => {
      macStatus.textContent = "Ready. Enter the PIN on your iPad to connect.";
    });
    peer.on("call", call => {
      if (activeCall) { call.close(); return; }
      activeCall = call;
      call.answer(screenStream);
      call.on("close", () => { activeCall = null; macStatus.textContent = "iPad disconnected. Your PIN is still active."; });
      call.on("error", () => { activeCall = null; macStatus.textContent = "Connection interrupted. Try reconnecting."; });
      macStatus.textContent = "iPad connected — sharing your screen.";
    });
    peer.on("error", err => {
      macStatus.textContent = err.type === "unavailable-id" ? "PIN collision. Stop and start again for a new PIN." : "Connection service error: " + err.type;
      if (err.type === "unavailable-id") stopSharing(macStatus.textContent);
    });
    screenStream.getVideoTracks()[0].addEventListener("ended", () => stopSharing("You stopped sharing from the browser."));
  } catch (err) {
    startButton.disabled = false;
    screenStream = null;
    macStatus.textContent = err.name === "NotAllowedError" ? "Screen sharing was cancelled or blocked by your browser or school settings." : "Could not start sharing: " + err.message;
  }
});
stopButton.addEventListener("click", () => stopSharing());

pinInput.addEventListener("input", () => { pinInput.value = pinInput.value.replace(/\D/g, "").slice(0, 6); });
document.querySelector("#connect").addEventListener("click", () => {
  const pin = pinInput.value.trim();
  if (!/^\d{6}$/.test(pin)) { ipadStatus.textContent = "Enter all 6 digits."; return; }
  if (!window.Peer) { ipadStatus.textContent = "Connection library did not load. Refresh and try again."; return; }
  closePeer();
  viewerWrap.hidden = true;
  ipadStatus.textContent = "Looking for your Mac…";
  peer = new Peer();
  peer.on("open", () => {
    const canvas = document.createElement("canvas");
    canvas.width = 2; canvas.height = 2;
    const context = canvas.getContext("2d");
    context.fillStyle = "#000"; context.fillRect(0, 0, 2, 2);
    const placeholderStream = canvas.captureStream(1);
    const call = peer.call("screenmirror-" + pin, placeholderStream);
    if (!call) { ipadStatus.textContent = "Could not start the connection. Check the PIN and try again."; return; }
    activeCall = call;
    call.on("close", () => placeholderStream.getTracks().forEach(track => track.stop()));
    call.on("stream", stream => {
      placeholderStream.getTracks().forEach(track => track.stop());
      remoteVideo.srcObject = stream;
      viewerWrap.hidden = false;
      ipadStatus.textContent = "Connected! Your Mac screen is showing below.";
      remoteVideo.play().catch(() => { ipadStatus.textContent = "Tap the video to start playback."; });
    });
    call.on("close", () => { ipadStatus.textContent = "The Mac ended the connection."; viewerWrap.hidden = true; });
    call.on("error", () => { ipadStatus.textContent = "Could not connect. Check that the Mac is still sharing and the PIN is correct."; });
    setTimeout(() => {
      if (!remoteVideo.srcObject) ipadStatus.textContent = "Still waiting. Check the PIN and make sure the Mac is sharing.";
    }, 12000);
  });
  peer.on("error", err => { ipadStatus.textContent = "Connection error: " + err.type + ". Make sure both devices are online."; });
});
document.querySelector("#fullscreen").addEventListener("click", async () => {
  try {
    if (remoteVideo.requestFullscreen) await remoteVideo.requestFullscreen();
    else if (remoteVideo.webkitEnterFullscreen) remoteVideo.webkitEnterFullscreen();
  } catch (_) { ipadStatus.textContent = "Full screen is unavailable in this browser."; }
});
window.addEventListener("beforeunload", () => { stopSharing("Page closed."); });
# Screen Mirror

A browser-based Mac-to-iPad screen mirroring experiment.

## How to try it

1. Publish this repository with GitHub Pages (Settings → Pages → Deploy from a branch → main → /(root)).
2. Open the published HTTPS page on the Mac in a browser that supports `getDisplayMedia()`.
3. Choose **I'm on Mac**, select **Start screen sharing**, and approve the browser's screen-sharing prompt.
4. Wait for the six-digit PIN to appear.
5. Open the same HTTPS page on the iPad, choose **I'm on iPad**, enter the PIN, and tap Connect.

Both devices need internet access. The page uses PeerJS's public signaling service to establish a WebRTC connection; the actual media stream is sent peer-to-peer when network conditions allow. The public signaling service may be unavailable or restricted on school networks.

## Important limitations

- This is **screen mirroring**, not a true extended desktop.
- The Mac browser must support screen capture and the school must allow the browser's screen-sharing permission. A website cannot bypass school restrictions.
- iPad Safari must support WebRTC video playback.
- This prototype uses a public PeerJS signaling service and a short PIN. Use it only for a test on a trusted network; do not share sensitive screens. A production version needs stronger pairing, rate limiting, and a controlled signaling service.
- If a school network blocks PeerJS or WebRTC, the connection will fail even if the page loads.

## Privacy

Screen capture begins only after the Mac user presses the button and approves the browser prompt. Stop sharing in the page or browser when finished. No screen recording is intentionally stored by this site.
# Screen Mirror — Mac virtual display to iPad

This project streams a screen from a Mac browser to an iPad browser. With a separate macOS virtual display, you can use it as an **extended desktop view** rather than simply showing the Mac's built-in screen.

## What this setup does (and does not do)

- BetterDisplay creates a separate virtual desktop in macOS.
- This website captures that virtual display and streams its picture to the iPad.
- Your Mac's built-in screen can show a different desktop.
- This prototype is **view-only on the iPad**. It does not forward iPad touch, mouse, or keyboard input to the Mac. Use the Mac's keyboard and pointer to control apps.
- The website itself cannot create a macOS display or install a display driver. The virtual display must be created by a Mac app.

## Set up the virtual display

1. Install BetterDisplay from its official website: https://betterdisplay.pro/
2. Open BetterDisplay settings.
3. Go to **Displays → Overview → Create New Virtual Screen…**
4. Choose **Pre-configured settings** and select an iPad-shaped preset (or another shape you prefer).
5. Select **Create Virtual Screen**, then open that virtual screen's settings and choose **Connect this virtual screen** if it is not already connected.
6. Open macOS **System Settings → Displays** and arrange the virtual display relative to the built-in display.
7. Move the windows you want onto the virtual desktop.

BetterDisplay's guide: https://betterdisplay.pro/guide/interface-reference/settings/displays/overview/create-virtual-screen/

Pre-configured virtual-screen creation and connection are available without a Pro license according to BetterDisplay's guide. Other advanced options may require Pro.

## Connect Screen Mirror

1. Publish this repository with GitHub Pages (Settings → Pages → Deploy from a branch → main → /(root)).
2. Open the published HTTPS page on the Mac in a browser that supports `getDisplayMedia()`.
3. Choose **I'm on Mac**, then press **Start sharing virtual display**.
4. In the browser's screen picker, explicitly select the BetterDisplay virtual screen, not the built-in Mac display. Approve screen sharing.
5. Wait for the six-digit PIN.
6. Open the same HTTPS page on the iPad, choose **I'm on iPad**, enter the PIN, and tap **Connect**.

Both devices need internet access. The page uses PeerJS's public signaling service to establish a WebRTC connection; the actual media stream is sent peer-to-peer when network conditions allow. The public signaling service may be unavailable or restricted on school networks.

## Limitations and privacy

- The iPad is currently a video viewer only. Touch and keyboard input are not sent back to the Mac.
- This is not Apple's Sidecar and does not create a native iPad display connection.
- Browser screen capture and school network policies can prevent sharing.
- This prototype uses a public PeerJS signaling service and a short PIN. Use it only for a test on a trusted network; do not share sensitive screens. A production version needs stronger pairing, rate limiting, and a controlled signaling service.
- Screen capture begins only after the Mac user presses the button and approves the browser prompt. Stop sharing in the page or browser when finished.

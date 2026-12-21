# Screen Mirror

A starter interface for pairing an iPad with a Mac so the iPad can become an additional display.

## Current status

This commit adds the responsive pairing interface only. It is **not yet a working screen-mirroring system**: the PIN field does not connect devices or transmit video.

## Why a Mac companion is required

A normal website cannot create a true extended macOS desktop. Screen Mirror needs a native macOS companion to request the required display capabilities, obtain the user's permission, and stream the selected display to the iPad. A signaling service is also needed to securely pair the devices and establish a WebRTC connection.

## Planned architecture

- **iPad:** browser-based receiver interface, with full-screen video playback.
- **Mac:** native companion app for virtual-display setup and screen streaming.
- **Pairing:** short-lived six-digit PIN, with explicit approval on the Mac.
- **Transport:** encrypted WebRTC media connection; signaling service used only to establish the connection.

## Run the current interface

Enable GitHub Pages for this repository using the `main` branch and root folder, then open the published site on the iPad or Mac.

## Privacy and permissions

Screen sharing should start only after the Mac user explicitly approves it. Never enter a PIN on a page you do not trust.
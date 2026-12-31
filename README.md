# Vanta for Windows

Create hybrid iPhone apps in TypeScript and React, preview changes as you type, and build an IPA from Windows.

[Vanta website](https://vanta.justloofy.dev/) · **[Download Vanta 1.4.0 for Windows x64](https://github.com/whimsyman/vanta-ide/releases/download/v1.4.0/Vanta-Setup-1.4.0-x64.exe)** · [SHA-256 checksum](https://github.com/whimsyman/vanta-ide/releases/download/v1.4.0/Vanta-Setup-1.4.0-x64.exe.sha256) · [All releases](https://github.com/whimsyman/vanta-ide/releases)

![Vanta IDE showing Clicker with its project files, editor and interactive phone preview](Vanta-preview.png)

## Install

1. Download **Vanta-Setup-1.4.0-x64.exe** on Windows 10 or 11 x64. For an update, close Vanta first.
2. Run setup and choose whether to add a desktop shortcut. Setup installs the app for your Windows account.
3. Open **Vanta** from the Start menu. The editor, Clicker starter and build tools are included.

The Windows installer is unsigned, so Windows may show an unknown publisher warning. To verify the download, run `Get-FileHash .\Vanta-Setup-1.4.0-x64.exe -Algorithm SHA256` from its folder in PowerShell and compare the result to the linked checksum.

## Start a project

![Vanta project launcher](Vanta-launcher.png)

Choose **New project** to start with **Clicker**, a working tally counter with a reset button and haptic feedback. **Open project** loads an existing Vanta app.

![New project view with template, project details and folder selection](Vanta-new-project.png)

Enter a name, optional author, version, bundle identifier and location. Click **Create project** to open your new app in the IDE. Edit **App.tsx** and watch the preview update. Use **File → Close Project** to return to your recent projects. Search by name, folder, author, GitHub repository or branch. Click **…** on a project for more actions. **Remove from Recents** only hides the entry. **Delete project…** asks before moving the whole local folder to the Recycle Bin. The GitHub repository stays online.

## Edit and preview

Drag tabs into the order you want. Press **Ctrl+,** to search settings for editor behavior, appearance, code assistance and live preview.

Vanta automatically closes JSX, TSX and HTML tags as you type. Press **Enter** between matching tags to indent the next line. Use **Ctrl+Space** for suggestions and **Tab** to accept a completion. Hover over a CSS color swatch to choose a color or change opacity.

Open images from the project pane or with **Ctrl+P**. Scroll to zoom, drag to pan, or double-click to switch between fit and actual size. Use **Edit SVG** and **Preview SVG** to switch views.

![Vanta image tab with the Clicker app icon and interactive phone preview](Vanta-images.png)

## Save a project to GitHub

1. Select **GitHub** on the launcher or press **Ctrl+Shift+G** in the editor. Continue with your existing GitHub CLI account or sign in through your browser.
2. Select a new repository or enter an existing **owner/repository**. New repositories default to private. For an existing repository, use an empty destination or one that shares your project's Git history.
3. Check the destination, files and unpublished history for anything private. Enter a commit message and publish. The toolbar then shows **Push** for your connected project.

The bundled [GitHub CLI](https://cli.github.com/manual/gh_auth_login) manages sign-in. **Disconnect** removes the Vanta connection while keeping the CLI session. Vanta pushes the current branch without forcing updates. If GitHub has conflicting changes, reconcile the branch with Git before retrying.

## Build and test

Choose **Build IPA** to create an unsigned package in your project's **build** folder. Use **Signed IPA** with your own Apple signing certificate, private key and matching provisioning profile for eligible devices. Keep signing files and passwords private.

The interactive preview uses a browser. Vanta packages web apps in a native iOS 15+ WebKit host. An unsigned IPA needs valid signing before installation on a standard iPhone. For Apple's Simulator, native SDK development or App Store submission, export an Xcode project and continue on a Mac.

## Updates and removal

Download the latest setup from [Releases](https://github.com/whimsyman/vanta-ide/releases). Remove Vanta from **Settings → Apps** in Windows. Uninstalling preserves your projects and preferences.

This repository hosts downloads and documentation. Vanta's development repository is private. For bug reports, [open an issue](https://github.com/whimsyman/vanta-ide/issues) with your Vanta and Windows versions and steps to reproduce the problem. Omit credentials and private project details.

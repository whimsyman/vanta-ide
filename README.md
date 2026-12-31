# Vanta for Windows

Create hybrid iPhone apps in TypeScript and React, preview changes as you type, and build an IPA from Windows.

**[Download Vanta 1.2.0 for Windows x64](https://github.com/whimsyman/vanta-ide/releases/download/v1.2.0/Vanta-Setup-1.2.0-x64.exe)** · [SHA-256 checksum](https://github.com/whimsyman/vanta-ide/releases/download/v1.2.0/Vanta-Setup-1.2.0-x64.exe.sha256) · [All releases](https://github.com/whimsyman/vanta-ide/releases)

![Vanta IDE showing Pulse with its project files, editor and interactive phone preview](Vanta-preview.png)

## Install

1. Download **Vanta-Setup-1.2.0-x64.exe** on Windows 10 or 11 x64. For an update, close Vanta first.
2. Run setup and choose whether to add a desktop shortcut. Setup installs the app for your Windows account.
3. Open **Vanta** from the Start menu. The editor, templates and build tools are included.

The Windows installer is unsigned, so Windows may show an unknown publisher warning. To verify the download, run `Get-FileHash .\Vanta-Setup-1.2.0-x64.exe -Algorithm SHA256` from its folder in PowerShell and compare the result to the linked checksum.

## Start a project

![Vanta project launcher with Blank, Pulse and Tasks templates](Vanta-launcher.png)

Choose **Create new project** or pick a template. **Blank** gives you a simple interactive screen, **Pulse** includes a fitness dashboard and **Tasks** demonstrates local storage.

![New project view with template, project details and folder selection](Vanta-new-project.png)

Enter a name, optional author, version, bundle identifier and location. Click **Create project** to open your new app in the IDE. Edit **App.tsx** and watch the preview update. Use **File → Close Project** to return to your recent projects. You can search, pin or remove entries without deleting files.

## Build and test

Choose **Build IPA** to create an unsigned package in your project's **build** folder. Use **Signed IPA** with your own Apple signing certificate, private key and matching provisioning profile for eligible devices. Keep signing files and passwords private.

The interactive preview uses a browser. Vanta packages web apps in a native iOS 15+ WebKit host. An unsigned IPA needs valid signing before installation on a standard iPhone. For Apple's Simulator, native SDK development or App Store submission, export an Xcode project and continue on a Mac.

## Updates and removal

Download the latest setup from [Releases](https://github.com/whimsyman/vanta-ide/releases). Remove Vanta from **Settings → Apps** in Windows. Uninstalling preserves your projects and preferences.

This repository hosts downloads and documentation. Vanta's development repository is private. For bug reports, [open an issue](https://github.com/whimsyman/vanta-ide/issues) with your Vanta and Windows versions and steps to reproduce the problem. Omit credentials and private project details.

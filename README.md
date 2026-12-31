# Vanta for Windows

Build iPhone apps on a Windows PC. Vanta 2.0 includes the LumaUI editor, a visual designer, an interactive phone preview, an action debugger and an IPA builder.

**[Download Vanta 2.0.0 for Windows x64](https://github.com/whimsyman/vanta-ide/releases/download/v2.0.0/Vanta-Setup-2.0.0-x64.exe)** · [SHA-256 checksum](https://github.com/whimsyman/vanta-ide/releases/download/v2.0.0/Vanta-Setup-2.0.0-x64.exe.sha256) · [Website](https://vanta.justloofy.dev/) · [Documentation](https://vanta.justloofy.dev/docs/) · [All releases](https://github.com/whimsyman/vanta-ide/releases)

![Vanta editing ContentView.luma with the Today checklist running in the phone preview](docs/v2-editor.png)

## Install

1. Download **Vanta-Setup-2.0.0-x64.exe** and the matching checksum on Windows 10 or 11 x64. Close Vanta before upgrading.
2. The Windows installer is unsigned. Check the download by running `Get-FileHash .\Vanta-Setup-2.0.0-x64.exe -Algorithm SHA256` in PowerShell from the download folder. Compare the full hash with the checksum.
3. Run setup, choose whether to add a desktop shortcut and open Vanta from Start. Setup installs it for the current Windows account.

Updates and uninstalling preserve your projects and preferences. To remove Vanta, find it under **Settings → Apps** in Windows.

## Create an app

Choose **New project**, enter a name and check the destination and bundle identifier. Open the Checklist starter and add a task in the preview. In `ContentView.luma`, change the heading from “Today” to “This week”. The preview refreshes as you edit.

LumaUI is Vanta’s own language with SwiftUI-style syntax. Here’s a complete counter you can paste into `ContentView.luma` in a scratch project.

```text
import LumaUI

struct ContentView: View {
  @State private var count = 0

  var body: some View {
    VStack(spacing: 16) {
      Text("Count: \(count)")
        .font(.largeTitle)
        .bold()
      Button("Add") { count += 1 }
        .buttonStyle(.borderedProminent)
    }
  }
}
```

Use **Design** to arrange views and edit properties. In **Debug**, place a breakpoint on an action, trigger it in the phone preview and step through the state changes.

- [First app](https://vanta.justloofy.dev/docs/#first-app) · [LumaUI basics](https://vanta.justloofy.dev/docs/#language) · [State and bindings](https://vanta.justloofy.dev/docs/#state)
- [Designer walkthrough](https://vanta.justloofy.dev/docs/#design) · [Debugging](https://vanta.justloofy.dev/docs/#debug) · [Settings and shortcuts](https://vanta.justloofy.dev/docs/#settings)
- [Build an IPA](https://vanta.justloofy.dev/docs/#build) · [Sign for a device](https://vanta.justloofy.dev/docs/#signing) · [Export to Xcode](https://vanta.justloofy.dev/docs/#xcode)

## Build and test

Choose **Build IPA** for an unsigned package in your project’s `build` folder. To run a build on a standard iPhone, choose **Signed IPA** with your Apple signing identity, private key and matching provisioning profile for that device. Keep credentials outside your project.

On iPhone, LumaUI apps run in an arm64 host that uses UIKit controls and JavaScriptCore for app logic. The Windows preview is browser-based. Check the signed build on a device for native layout, navigation and hardware behavior. Vanta compiles LumaUI files. For Swift projects, Apple’s Simulator or App Store submission, use Xcode on macOS.

Earlier [React and TypeScript projects](https://vanta.justloofy.dev/docs/#react) still open and build with their WebKit host.

## Projects and GitHub

Work locally or use **Ctrl+Shift+G** to [publish a project](https://vanta.justloofy.dev/docs/#github). New repositories default to private. Check the destination, files and history before publishing. Use **Push** for later changes.

Choose **File → Close Project** to return to recent projects. The **…** menu offers **Remove from Recents**, which keeps your files, and **Delete project…**, which asks before moving the entire local folder to the Recycle Bin. Back up unpushed work first. The GitHub repository stays online.

## Support

This repository hosts Windows downloads and documentation. Vanta’s development repository is private. For help, check [troubleshooting](https://vanta.justloofy.dev/docs/#troubleshooting) or [report an issue](https://github.com/whimsyman/vanta-ide/issues). Include Vanta and Windows versions and steps to reproduce the problem. Leave out credentials and private project details.

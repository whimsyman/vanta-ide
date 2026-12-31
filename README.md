# Vanta for Windows

Build iPhone apps on a Windows PC. Vanta 2.2 includes a LumaUI workspace with project-wide navigation, an interactive phone preview, a test runner, an action debugger and an IPA builder.

**[Download Vanta 2.2.0 for Windows x64](https://github.com/whimsyman/vanta-ide/releases/download/v2.2.0/Vanta-Setup-2.2.0-x64.exe)** · [SHA-256 checksum](https://github.com/whimsyman/vanta-ide/releases/download/v2.2.0/Vanta-Setup-2.2.0-x64.exe.sha256) · [Website](https://vanta.justloofy.dev/) · [Documentation](https://vanta.justloofy.dev/docs/) · [All releases](https://github.com/whimsyman/vanta-ide/releases)

![FieldNotes open in Vanta with a multi-file LumaUI project and the interactive phone preview](docs/v22-fieldnotes.png)

## Install

1. Download **Vanta-Setup-2.2.0-x64.exe** and the matching checksum on Windows 10 or 11 x64. Close Vanta before upgrading.
2. The Windows installer is unsigned. Check the download by running `Get-FileHash .\Vanta-Setup-2.2.0-x64.exe -Algorithm SHA256` in PowerShell from the download folder. Compare the full hash with the checksum.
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

Choose a [phone size](https://vanta.justloofy.dev/docs/#devices) and try your layout in portrait and landscape. Open **Debug** from the left rail with **Ctrl+Shift+D**. Place the cursor on `count += 1` and press **F9** to set a breakpoint. Tap **Add**, press **F10** to step and **F8** to resume.

- [First app](https://vanta.justloofy.dev/docs/#first-app) · [LumaUI basics](https://vanta.justloofy.dev/docs/#language) · [State and bindings](https://vanta.justloofy.dev/docs/#state)
- [LumaUI reference](https://vanta.justloofy.dev/docs/#reference) · [Button playground](https://vanta.justloofy.dev/docs/#style-lab) · [Colors and gradients](https://vanta.justloofy.dev/docs/#colors)
- [Debugging](https://vanta.justloofy.dev/docs/#debug) · [Settings and shortcuts](https://vanta.justloofy.dev/docs/#settings)
- [Build an IPA](https://vanta.justloofy.dev/docs/#build) · [Sign for a device](https://vanta.justloofy.dev/docs/#signing) · [Export to Xcode](https://vanta.justloofy.dev/docs/#xcode)

## Build a multi-screen app

[Download FieldNotes.zip](https://vanta.justloofy.dev/FieldNotes.zip), extract it and open the folder containing `ios.json`. The [FieldNotes tutorial](https://vanta.justloofy.dev/docs/#fieldnotes) follows one note through search, navigation, editing and persistence.

Use **Ctrl+Alt+N** to create a new LumaUI view. **Ctrl+T** finds symbols throughout the project and **Ctrl+Shift+O** opens the current file’s outline. **F12** jumps to a definition, **Shift+F12** lists references, and **F2** renames a symbol. Run the project’s tests with **Ctrl+Shift+U**. See [Editor and preview](https://vanta.justloofy.dev/docs/#editor) and [Testing](https://vanta.justloofy.dev/docs/#tests).

## Try Tide

[Download Tide.zip](https://vanta.justloofy.dev/Tide.zip) and extract it. Choose **Open project** and select the extracted folder containing `ios.json`. Follow the [Tide walkthrough](https://vanta.justloofy.dev/docs/#tide) to edit a custom chart and a field note sheet. The chart uses fixed sample readings and provides no current forecast.

## Build and test

Choose **Build IPA** for an unsigned package in your project’s `build` folder. To run a build on a standard iPhone, choose **Signed IPA** with your Apple signing identity, private key and matching provisioning profile for that device. Keep credentials outside your project.

On iPhone, LumaUI apps run in an arm64 host that uses UIKit controls and JavaScriptCore for app logic. The Windows preview is browser-based. Check the signed build on a device for native layout, navigation and hardware behavior. Vanta compiles LumaUI files. For Swift projects, Apple’s Simulator or App Store submission, use Xcode on macOS.

Earlier [React and TypeScript projects](https://vanta.justloofy.dev/docs/#react) still open and build with their WebKit host.

## Projects and GitHub

Work locally or use **Ctrl+Shift+G** to [publish a project](https://vanta.justloofy.dev/docs/#github). New repositories default to private. Check the destination, files and history before publishing. Use **Push** for later changes.

Choose **File → Close Project** to return to recent projects. The **…** menu offers **Remove from Recents**, which keeps your files, and **Delete project…**, which asks before moving the entire local folder to the Recycle Bin. Back up unpushed work first. The GitHub repository stays online.

## Support

This repository hosts Windows downloads and documentation. Vanta’s development repository is private. For help, check [troubleshooting](https://vanta.justloofy.dev/docs/#troubleshooting) or [report an issue](https://github.com/whimsyman/vanta-ide/issues). Include Vanta and Windows versions and steps to reproduce the problem. Leave out credentials and private project details.

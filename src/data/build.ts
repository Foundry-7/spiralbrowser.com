// Single source for the per-OS build stages, shared by the homepage build
// sheet (DownloadBlock) and the /docs getting-started page so the two can
// never tell different instructions.

export interface BuildStage {
  title: string;
  cmd: string;
  expect: string;
}

export interface BuildOs {
  id: "macos" | "linux" | "windows";
  label: string;
  note: string;
  manual: string | null;
  stages: BuildStage[];
}

const clone =
  "git clone https://github.com/Foundry-7/spiral-browser.git\ncd spiral-browser\ncargo build --release";
// -y keeps rustup from stopping at its interactive prompt, so a pasted
// stage runs straight through.
const rustup =
  "curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y\nsource \"$HOME/.cargo/env\"\ncargo --version";

export const buildOses: BuildOs[] = [
  {
    id: "macos",
    label: "macOS",
    note: "Run one stage at a time. Stage 2 opens Apple's installer; let it finish before stage 3.",
    manual: null,
    stages: [
      { title: "Install Rust", cmd: rustup, expect: "A cargo version line. Manual installs are documented at rustup.rs." },
      { title: "Apple build tools", cmd: "xcode-select --install", expect: "A window asks to install the Command Line Tools. Confirm it and wait until it says the software was installed." },
      { title: "Clone, build, run", cmd: `${clone}\n./target/release/spiral-browser --hello`, expect: "The first build takes minutes, then it renders “Hello, Spiral!” to a frame you can inspect." },
    ],
  },
  {
    id: "linux",
    label: "Linux",
    note: "Run one stage at a time; stage 2 asks for your password. On Fedora, use sudo dnf install gcc for stage 2.",
    manual: null,
    stages: [
      { title: "Install Rust", cmd: rustup, expect: "A cargo version line. Manual installs are documented at rustup.rs." },
      { title: "C compiler (Debian, Ubuntu)", cmd: "sudo apt-get update && sudo apt-get install -y build-essential", expect: "Packages install without errors." },
      { title: "Clone, build, run", cmd: `${clone}\n./target/release/spiral-browser --hello`, expect: "The first build takes minutes, then it renders “Hello, Spiral!” to a frame you can inspect." },
    ],
  },
  {
    id: "windows",
    label: "Windows",
    note: "Run one stage at a time in PowerShell.",
    manual: "First, by hand: install Visual Studio 2022 or later with the “Desktop development with C++” workload, or the standalone Build Tools.",
    stages: [
      { title: "Install Rust", cmd: "winget install --id Rustlang.Rustup", expect: "winget reports the install. Then close PowerShell and open a new window, so cargo is on your PATH." },
      { title: "Clone, build, run", cmd: `cargo --version\n${clone}\n.\\target\\release\\spiral-browser.exe --hello`, expect: "In the new window, cargo prints a version line. The first build takes minutes, then it renders “Hello, Spiral!” to a frame you can inspect." },
    ],
  },
];

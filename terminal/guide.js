window.GUIDE = {
  id: "terminal", name: "Terminal", lang: "bash",
  intro: "Move faster in any terminal.",
  groups: [
    { name: "Shortcuts", categories: ["Shortcuts"] },
    { name: "Sessions", categories: ["Sessions"] },
    { name: "Setup", categories: ["Setup"] },
  ],
  picks: [
    ["Find a command you ran before", "Ctrl+R", "line-editing", "Type part of it; press Ctrl+R again for older ones."],
    ["Keep work running after you disconnect", "tmux", "tmux", "Reconnect later with tmux attach."],
    ["Shorten a long command", "alias", "shell-config", "Put it in ~/.zshrc or ~/.bashrc."],
  ],
  footnote: "Shortcuts are for Bash and Zsh with their default (Emacs-style) keys.",
  more: [
    ["The Missing Semester", "https://missing.csail.mit.edu/", "MIT's free course on the shell, editors and Git."],
    ["tmux wiki", "https://github.com/tmux/tmux/wiki", "Official getting started guide."],
    ["Apple: Terminal guide", "https://support.apple.com/guide/terminal/welcome/mac", "For macOS."],
  ],
};
window.ENTRIES = [];

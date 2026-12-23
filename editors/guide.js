window.GUIDE = {
  id: "editors", name: "Text Editors", lang: "text",
  intro: "VS Code, nano and find & replace.",
  groups: [
    { name: "VS Code", categories: ["VS Code"] },
    { name: "Terminal editors", categories: ["Terminal editors"] },
    { name: "Finding text", categories: ["Finding text"] },
  ],
  picks: [
    ["Quick edit over SSH", "nano", "nano", "Its shortcuts are shown on screen."],
    ["Change a name everywhere", "F2 in VS Code", "vscode-code", "Understands the code, unlike find and replace."],
    ["Edit several places at once", "Multiple cursors", "vscode-edit", "Ctrl+D adds the next match."],
    ["Reuse part of a match", "Capture group: ( ) and $1", "find-regex", "In find and replace with regex on."],
  ],
  footnote: "Shortcuts are the defaults. If you've remapped keys, check your editor's settings.",
};
window.ENTRIES = [];

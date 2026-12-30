window.GUIDE = {
  id: "vim", keys: true, name: "Vim / vi", lang: "text",
  intro: "Get in, edit, get out.",
  groups: [
    { name: "Basics", categories: ["Basics"] },
    { name: "Editing", categories: ["Editing"] },
    { name: "Files & settings", categories: ["Files & settings"] },
  ],
  picks: [
    ["Get out", "Esc, then :q! or :wq", "vim-survive", ":q! throws changes away; :wq saves them."],
    ["Change what's inside quotes", "ci\"", "vim-edit", "Works with ( [ { and tags too."],
    ["Replace in the whole file", ":%s/old/new/gc", "vim-search", "c asks before each one."],
    ["Edit many lines at once", "Ctrl+V, then I", "vim-visual", "Block selection."],
  ],
  footnote: "Works in Vim and Neovim. Plain vi lacks some features, such as visual mode and text objects.",
  more: [
    ["OpenVim", "https://openvim.com/", "Interactive lessons in your browser."],
    ["Vim help", "https://vimhelp.org/", "The official help, searchable."],
  ],
};
window.ENTRIES = [];

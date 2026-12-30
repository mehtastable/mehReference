ENTRIES.push(
{ id: "vscode-move", title: "VS Code: Open & Navigate", cat: "VS Code", tags: ["vscode", "command palette", "quick open", "go to definition", "sidebar", "terminal", "visual studio code"],
  sum: "macOS keys first, then Windows and Linux.",
  syn: [
    ["Cmd+Shift+P | Ctrl+Shift+P", "Command Palette: search every command."],
    ["Cmd+P | Ctrl+P", "Open a file by name. Add :42 for a line, @ for a symbol."],
    ["Ctrl+G | Ctrl+G", "Go to a line."],
    ["F12, Shift+F12", "Go to the definition; find all uses."],
    ["Ctrl+- | Alt+Left", "Go back. On Linux: Ctrl+Alt+-."],
    ["Cmd+Shift+F | Ctrl+Shift+F", "Search in all files."],
    ["Ctrl+` | Ctrl+`", "Show or hide the terminal."],
    ["Cmd+B | Ctrl+B", "Show or hide the sidebar."],
    ["Cmd+\\ | Ctrl+\\", "Split the editor."],
    ["Cmd+, | Ctrl+,", "Settings."],
    ["Cmd+K Cmd+S | Ctrl+K Ctrl+S", "See and change shortcuts."],
    ["code ., code -d a b", "From a terminal: open this folder; compare two files."],
  ],
  gotchas: ["On macOS, install the code command first: Command Palette, 'Shell Command: Install code command in PATH'."],
  docs: [["VS Code: keyboard shortcuts", "https://code.visualstudio.com/docs/configure/keybindings"], ["VS Code: code navigation", "https://code.visualstudio.com/docs/editing/editingevolved"]] },
{ id: "vscode-edit", title: "VS Code: Edit Faster", cat: "VS Code", tags: ["vscode", "multi cursor", "multiple cursors", "move line", "duplicate", "comment", "format", "fold"],
  sum: "macOS keys first, then Windows and Linux.",
  syn: [
    ["Cmd+D | Ctrl+D", "Also select the next match."],
    ["Cmd+Shift+L | Ctrl+Shift+L", "Select every match."],
    ["Option+Click | Alt+Click", "Add a cursor."],
    ["Option+Cmd+Up/Down | Ctrl+Alt+Up/Down", "Add a cursor above or below. On Linux: Shift+Alt+Up/Down."],
    ["Option+Up/Down | Alt+Up/Down", "Move the line."],
    ["Shift+Option+Down | Shift+Alt+Down", "Duplicate the line. On Linux: Ctrl+Shift+Alt+Down."],
    ["Cmd+Shift+K | Ctrl+Shift+K", "Delete the line."],
    ["Cmd+/ | Ctrl+/", "Comment or uncomment."],
    ["Shift+Option+F | Shift+Alt+F", "Format the file. On Linux: Ctrl+Shift+I."],
    ["Cmd+Enter | Ctrl+Enter", "New line below, from anywhere in the line."],
    ["Option+Cmd+[ | Ctrl+Shift+[", "Fold this section."],
  ],
  docs: [["VS Code: basic editing", "https://code.visualstudio.com/docs/editing/codebasics"], ["Shortcut sheet for macOS (PDF)", "https://code.visualstudio.com/shortcuts/keyboard-shortcuts-macos.pdf"], ["Shortcut sheet for Windows (PDF)", "https://code.visualstudio.com/shortcuts/keyboard-shortcuts-windows.pdf"]] },
{ id: "vscode-code", title: "VS Code: Refactor & Debug", cat: "VS Code", tags: ["vscode", "rename", "debug", "breakpoint", "quick fix", "intellisense", "refactor"],
  sum: "macOS keys first where they differ.",
  syn: [
    ["F2", "Rename everywhere, understanding the code."],
    ["Cmd+. | Ctrl+.", "Quick fix for the problem under the cursor."],
    ["Ctrl+Space", "Show suggestions."],
    ["F8, Shift+F8", "Next problem, previous problem."],
    ["F5, Shift+F5", "Start or continue debugging; stop."],
    ["F9", "Breakpoint on or off."],
    ["F10, F11, Shift+F11", "Step over, into, out."],
    ["Right-click a breakpoint", "Add a condition, or a message to log.", "text"],
    ["Cmd+Shift+B | Ctrl+Shift+B", "Run the build task."],
  ],
  gotchas: ["Rename and definitions need the extension for that language, such as Python or C/C++.", "On a Mac, F-keys may need Fn held down."],
  docs: [["VS Code: debugging", "https://code.visualstudio.com/docs/debugtest/debugging"], ["VS Code: refactoring", "https://code.visualstudio.com/docs/editing/refactoring"]] },
{ id: "nano", title: "nano", cat: "Terminal editors", tags: ["nano", "pico", "ssh editor", "save", "exit"],
  sum: "The easy terminal editor. ^ means Ctrl and M- means Alt in its on-screen help.",
  syn: [
    ["Ctrl+S, or Ctrl+O then Enter", "Save; save under a name you confirm."],
    ["Ctrl+X", "Exit. Asks if there are changes."],
    ["Ctrl+F, Alt+F", "Search; find next. Before version 8: Ctrl+W, Alt+W."],
    ["Alt+R", "Find and replace. Ctrl+\\ also works."],
    ["Ctrl+K, Ctrl+U", "Cut a line, paste."],
    ["Alt+A, then Alt+6", "Start selecting; copy."],
    ["Alt+U, Alt+E", "Undo, redo."],
    ["Alt+G", "Go to a line number."],
    ["nano +42 file, nano -l file", "Open at line 42; show line numbers."],
    ["sudo nano /etc/hosts", "Edit a system file."],
  ],
  gotchas: ["Recent versions changed several shortcuts. The two lines at the bottom of the screen, and Ctrl+G, show the ones yours uses.", "macOS now opens pico when you type nano, and it has fewer features. brew install nano gets the real one."],
  docs: [["nano cheat sheet", "https://www.nano-editor.org/dist/latest/cheatsheet.html"], ["nano manual", "https://www.nano-editor.org/dist/latest/nano.html"]] },
{ id: "emacs", title: "Emacs Survival Kit", cat: "Terminal editors", tags: ["emacs", "C-x", "M-x", "exit"],
  sum: "C- means hold Ctrl; M- means hold Alt (Option on a Mac).",
  syn: [
    ["C-x C-s, C-x C-c", "Save, quit."],
    ["C-g", "Cancel whatever is happening."],
    ["C-x C-f", "Open a file."],
    ["C-/", "Undo."],
    ["C-s, C-r", "Search forward, backward."],
    ["M-%", "Find and replace."],
    ["C-Space, then move, M-w or C-w", "Select, then copy or cut."],
    ["C-y", "Paste."],
    ["C-x 2, C-x 3, C-x o, C-x 1", "Split, split side by side, switch, close the others."],
    ["C-x b", "Switch to another open file."],
    ["M-x name", "Run any command by name."],
  ],
  docs: [["GNU Emacs manual", "https://www.gnu.org/software/emacs/manual/html_node/emacs/index.html"], ["Emacs reference card (PDF)", "https://www.gnu.org/software/emacs/refcards/pdf/refcard.pdf"]] },
{ id: "find-regex", title: "Regex for Find & Replace", cat: "Finding text", lang: "python", tags: ["regex", "regular expression", "capture group", "pattern", "lookahead", "find replace"],
  sum: "Turn on the .* button in your editor's search box. This is the common core that works nearly everywhere.",
  syn: [
    [".  \\d  \\w  \\s", "Any character, digit, word character, space."],
    ["\\D  \\W  \\S", "The opposite of each."],
    ["[abc]  [^abc]  [a-z]", "One of these; none of these; a range."],
    ["*  +  ?  {3}  {2,5}", "0 or more, 1 or more, optional, exactly 3, 2 to 5."],
    [".*?", "As little as possible."],
    ["^  $  \\b", "Start of line, end of line, edge of a word."],
    ["(cat|dog)", "Either one."],
    ["( )  then  $1", "Capture, then reuse in the replacement. \\1 in sed, Vim and Python."],
    ["(?:...)", "Group without capturing."],
    ["(?=...)  (?!...)", "Followed by; not followed by."],
    ["\\.  \\(  \\\\", "A literal dot, parenthesis, backslash."],
    ["^\\s*\\n", "Blank lines. Replace with nothing to remove them."],
  ],
  code: String.raw`import re

text = """Lovelace, Ada
Hopper, Grace

Turing, Alan"""

# "Last, First" to "First Last"      Find: ^(\w+), (\w+)$   Replace: $2 $1
print(re.sub(r"^(\w+), (\w+)$", r"\2 \1", text, flags=re.M))
print("---")

# Remove blank lines                 Find: ^\s*\n           Replace: (nothing)
print(re.sub(r"^\s*\n", "", text, flags=re.M))
print("---")

# Dates 12/22/2026 to 2026-12-22     Find: (\d+)/(\d+)/(\d{4})
print(re.sub(r"(\d+)/(\d+)/(\d{4})", r"\3-\1-\2", "due 12/22/2026"))`,
  gotchas: ["sed and grep need -E for + ? | ( ) without backslashes.", "* is greedy: \".*\" on a line with two quoted words matches from the first quote to the last. Use \".*?\"."],
  docs: [["regex101: test and explain a pattern", "https://regex101.com/"], ["VS Code: find and replace", "https://code.visualstudio.com/docs/editing/codebasics#_find-and-replace"], ["MDN: regular expressions", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions"]] });

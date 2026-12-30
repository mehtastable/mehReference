// Every guide. The id is also its folder name. "group" is its section on the home page.
// Planned guides are listed at the bottom of the home page. tools/new_guide.py creates the folder for a new one.
window.GUIDES = [
  { id: "python", name: "Python", glyph: "py", group: "Languages", desc: "Syntax, collections, files, async" },
  { id: "cpp", name: "C / C++", glyph: "c++", group: "Languages", desc: "Pointers, memory, STL, C++20" },
  { id: "java", name: "Java", glyph: "jv", group: "Languages", desc: "Java 21, collections, streams" },
  { id: "sql", name: "SQL", glyph: "sql", group: "Languages", desc: "Joins, grouping, window functions" },

  { id: "rust", name: "Rust", glyph: "rs", group: "Languages", desc: "Ownership, enums, errors, Cargo" },
  { id: "fortran", name: "Fortran", glyph: "f90", group: "Languages", desc: "Arrays, modules, formats, old code" },

  { id: "r", name: "R", glyph: "R", group: "Math & statistics", desc: "Data frames, dplyr, ggplot2, tests" },
  { id: "matlab", name: "MATLAB", glyph: "M", group: "Math & statistics", desc: "Matrices, plots, fitting, ODEs" },
  { id: "mathematica", name: "Mathematica", glyph: "∫", group: "Math & statistics", desc: "Solve, integrate, plot, patterns" },
  { id: "spss", name: "SPSS", glyph: "Σ", group: "Math & statistics", desc: "Syntax and menus, which test to use" },

  { id: "terminal", name: "Terminal", glyph: ">_", group: "Command line", desc: "Shortcuts, tmux, aliases, macOS" },
  { id: "bash", name: "Bash", glyph: "$", group: "Command line", desc: "Files, pipes, grep/sed/awk, scripts" },
  { id: "powershell", name: "PowerShell", glyph: "PS>", group: "Command line", desc: "Objects, files, scripts, Windows admin" },
  { id: "cmd", name: "Command Prompt", glyph: "C:\\>", group: "Command line", desc: "Files, repair, network, batch files" },

  { id: "vim", name: "Vim / vi", glyph: ":wq", group: "Editors", desc: "Survive, move, edit, replace" },
  { id: "editors", name: "Text Editors", glyph: "|", group: "Editors", desc: "VS Code, nano, Emacs, regex" },
  { id: "ides", name: "IDEs", glyph: "▶", group: "Editors", desc: "Which one for each language, shortcuts" },

  { id: "git", name: "Git & GitHub", glyph: "git", group: "Tools & systems", desc: "Everyday commands, undo, branches" },
  { id: "linux", name: "Linux Admin", glyph: "#", group: "Tools & systems", desc: "Services, SSH, network, disks" },
  { id: "docker", name: "Docker", glyph: "dkr", group: "Tools & systems", desc: "Containers, images, Compose" },

  { id: "datascience", name: "Data Science", glyph: "ds", group: "Tools & systems", status: "external", url: "../mehDataScience/index.html", desc: "meh.DataScience: its own site" },
  { id: "embedded", name: "Boards & FPGAs", glyph: "mcu", group: "Tools & systems", status: "external", url: "../mehEmbedded/index.html", desc: "meh.Embedded: Arduino, ESP32, Teensy, Verilog" },

  ...["JavaScript / TypeScript", "HTML / CSS", "LaTeX", "Markdown", "Algorithms & data structures"].map(name => ({ name, status: "planned" })),
];

window.GUIDE = {
  id: "cmd", name: "Command Prompt", lang: "cmd",
  intro: "The classic Windows command line.",
  groups: [
    { name: "Basics", categories: ["Basics"] },
    { name: "Files", categories: ["Files"] },
    { name: "System", categories: ["System"] },
    { name: "Batch files", categories: ["Batch files"] },
  ],
  picks: [
    ["Copy a folder reliably", "robocopy", "cmd-files", "Handles retries and long paths."],
    ["Repair Windows system files", "sfc /scannow", "cmd-system", "Needs an administrator window."],
    ["See what's using a port", "netstat -ano", "cmd-network", "Match the PID in Task Manager."],
    ["Anything longer than a few lines", "PowerShell", "cmd-batch", "Batch files are awkward for real scripts."],
  ],
  footnote: "For Windows 10 and 11. These weren't run here.",
};
window.ENTRIES = [];

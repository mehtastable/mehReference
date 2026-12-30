window.GUIDE = {
  id: "powershell", name: "PowerShell", lang: "powershell",
  intro: "The Windows shell that works with objects.",
  groups: [
    { name: "Basics", categories: ["Basics"] },
    { name: "Files & text", categories: ["Files & text"] },
    { name: "Scripting", categories: ["Scripting"] },
    { name: "System", categories: ["System"] },
  ],
  picks: [
    ["Find a command", "Get-Command *word*", "ps-basics", "Then Get-Help name -Examples."],
    ["See what a result contains", "| Get-Member", "ps-objects", "Lists its properties and methods."],
    ["Test before changing anything", "-WhatIf", "ps-files", "Shows what would happen."],
    ["Stop when something fails", "$ErrorActionPreference = 'Stop'", "ps-errors", "Many errors otherwise only print a message."],
  ],
  footnote: "Written for PowerShell 7, with notes where Windows PowerShell 5.1 differs. These weren't run here.",
  more: [
    ["PowerShell 101", "https://learn.microsoft.com/en-us/powershell/scripting/learn/ps101/00-introduction", "Microsoft's free beginner book."],
    ["PowerShell documentation", "https://learn.microsoft.com/en-us/powershell/", "Every command."],
  ],
};
window.ENTRIES = [];

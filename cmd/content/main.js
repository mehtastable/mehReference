ENTRIES.push(
{ id: "cmd-basics", title: "Move Around & Get Help", cat: "Basics", tags: ["cd", "dir", "help", "cls", "history", "shortcuts"],
  sum: "Press Win+R, type cmd, press Enter. For an administrator window, search for cmd and press Ctrl+Shift+Enter.",
  syn: [
    ["cd", "Show the current folder (pwd)."],
    ["cd folder, cd .., cd \\", "Go in, up, to the top of the drive."],
    ["cd /d D:\\work", "Change drive and folder together. Just D: changes drive."],
    ["dir, dir /a, dir /s *.log", "List; with hidden files; search subfolders."],
    ["dir /b /o-d", "Names only, newest first."],
    ["command /?", "Help for a command."],
    ["cls", "Clear the screen."],
    ["Up, F7, Tab", "Previous command, history list, complete a name."],
    ["Ctrl+C", "Stop a command."],
    ["start .", "Open this folder in File Explorer."],
    ["exit", "Close."],
  ],
  gotchas: ["cd D:\\work without /d doesn't seem to do anything when you're on another drive.", "Put quotes around paths with spaces: cd \"C:\\Program Files\"."],
  docs: [["Windows commands, A to Z", "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/windows-commands"], ["SS64: every command, with examples", "https://ss64.com/nt/"]] },
{ id: "cmd-pipes", title: "Pipes, Redirection & Search", cat: "Basics", tags: ["find", "findstr", "grep", "redirect", "more", "clip", "type"],
  sum: "Join commands, save output and search text.",
  syn: [
    ["type file.txt, more file.txt", "Show a file; page by page."],
    ["cmd > out.txt, cmd >> out.txt", "Save output; add to a file."],
    ["cmd > out.txt 2>&1", "Include errors."],
    ["cmd > nul 2>&1", "Hide everything."],
    ["cmd | clip", "Copy the output to the clipboard."],
    ["findstr /i \"error\" log.txt", "Search, ignoring case."],
    ["findstr /s /n \"TODO\" *.c", "Search subfolders, with line numbers."],
    ["tasklist | find \"chrome\"", "Filter another command's output."],
    ["a && b, a || b, a & b", "If it worked, if it failed, always."],
    ["fc a.txt b.txt", "Compare two files."],
    ["sort file.txt", "Sort lines."],
  ],
  gotchas: ["find needs double quotes around the text.", "findstr treats a space as 'or': findstr \"a b\" finds a or b. Use /c:\"a b\" for the exact phrase."],
  docs: [["findstr", "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/findstr"], ["SS64: redirection", "https://ss64.com/nt/syntax-redirection.html"]] },
{ id: "cmd-files", title: "Copy, Move & Delete", cat: "Files", tags: ["copy", "xcopy", "robocopy", "del", "rmdir", "ren", "mkdir", "attrib", "mklink"],
  sum: "Classic file commands. Deleting here skips the Recycle Bin.",
  syn: [
    ["mkdir a\\b\\c", "Create folders, parents included."],
    ["copy a.txt b.txt, move a.txt dir", "Copy, move."],
    ["ren old.txt new.txt, ren *.txt *.md", "Rename one; many."],
    ["del file.txt, del /s *.tmp", "Delete; in all subfolders."],
    ["rmdir /s /q folder", "Delete a folder and everything in it, without asking."],
    ["robocopy src dest /e", "Copy a folder with all its subfolders."],
    ["robocopy src dest /mir /l", "Mirror. /l only lists what it would do."],
    ["attrib +h file, attrib -r file", "Hide; remove read-only."],
    ["mklink /d link target", "Link to a folder (administrator)."],
    ["tree /f", "Show the folder structure."],
    ["where python", "Which program will run?"],
  ],
  gotchas: ["robocopy /mir deletes files in the destination that aren't in the source. Try /l first.", "robocopy exit codes below 8 mean success, so a script that checks for 0 will report a false failure."],
  docs: [["robocopy", "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/robocopy"], ["del", "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/del"]] },
{ id: "cmd-system", title: "System & Repair", cat: "System", tags: ["tasklist", "taskkill", "sfc", "dism", "chkdsk", "shutdown", "systeminfo", "services"],
  sum: "Check, repair and control Windows.",
  syn: [
    ["systeminfo, ver, hostname", "Details, version, computer name."],
    ["tasklist, taskkill /im app.exe /f", "Running programs; force one to close."],
    ["taskkill /pid 1234 /f", "By process ID."],
    ["sfc /scannow", "Check and repair system files (administrator)."],
    ["DISM /Online /Cleanup-Image /RestoreHealth", "Repair the source sfc uses. Run it if sfc fails, then sfc again."],
    ["chkdsk C: /f", "Fix disk errors at the next restart."],
    ["shutdown /r /t 0, shutdown /s /t 60, shutdown /a", "Restart now; shut down in 60 s; cancel."],
    ["sc query name, net start name, net stop name", "Service status, start, stop."],
    ["powercfg /batteryreport", "Battery health report."],
    ["set, set PATH, setx NAME value", "Show variables; one; save permanently."],
    ["gpupdate /force", "Refresh company policies."],
  ],
  gotchas: ["setx affects new windows only, not the one you're in.", "Don't use setx to edit PATH: it can cut it off at 1,024 characters. Use System Properties, Environment Variables."],
  docs: [["Microsoft: use the System File Checker", "https://support.microsoft.com/en-us/topic/use-the-system-file-checker-tool-to-repair-missing-or-corrupted-system-files-79aa86cb-ca52-166a-92a3-966e85d4094e"], ["setx", "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/setx"]] },
{ id: "cmd-network", title: "Network", cat: "System", tags: ["ipconfig", "ping", "netstat", "dns", "tracert", "wifi", "nslookup", "netsh"],
  sum: "Find your address and work out where a connection fails.",
  syn: [
    ["ipconfig, ipconfig /all", "My addresses; every detail."],
    ["ipconfig /release && ipconfig /renew", "Get a new address."],
    ["ipconfig /flushdns", "Clear the DNS cache."],
    ["ping host, ping -t host", "Is it reachable; until Ctrl+C."],
    ["tracert host, pathping host", "The route; with packet loss."],
    ["nslookup example.com 1.1.1.1", "Look up a name, asking a specific server."],
    ["netstat -ano | findstr :8080", "What's using a port. The last column is the PID."],
    ["netsh wlan show profiles", "Saved Wi-Fi networks."],
    ["netsh wlan show profile name=\"X\" key=clear", "Show a saved network's password."],
    ["netsh int ip reset, netsh winsock reset", "Reset networking (administrator, then restart)."],
    ["net use Z: \\\\server\\share", "Connect a network drive."],
    ["arp -a", "Devices seen on the local network."],
  ],
  gotchas: ["No reply to ping doesn't prove a machine is down. Many firewalls block it."],
  docs: [["ipconfig", "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig"], ["netstat", "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/netstat"]] },
{ id: "cmd-batch", title: "Batch Files", cat: "Batch files", lang: "cmd", tags: ["bat", "script", "for", "if", "errorlevel", "set", "goto", "variables"],
  sum: "Commands in a .bat or .cmd file. For anything complicated, use PowerShell.",
  syn: [
    ["@echo off", "First line: don't print each command."],
    ["set name=Ada", "Variable. No spaces around =."],
    ["echo Hello %name%", "Use it."],
    ["%1, %~dp0", "First argument; the folder this file is in."],
    ["set /a n=5+3, set /p x=Name? ", "Math; ask the user."],
    ["if exist file.txt (...) else (...)", "Check for a file."],
    ["if \"%1\"==\"\" echo missing", "Compare text."],
    ["if errorlevel 1 exit /b 1", "Stop if the last command failed."],
    ["for %%f in (*.txt) do echo %%f", "Loop. Use a single % when typing it directly."],
    ["for /l %%i in (1,1,5) do echo %%i", "1 to 5."],
    ["call other.bat", "Run another batch file and come back."],
    ["rem note  or  :: note", "Comment."],
  ],
  code: String.raw`@echo off
setlocal

if "%~1"=="" (
    echo Usage: backup.bat FOLDER
    exit /b 1
)

set "dest=%~dp0backup"
robocopy "%~1" "%dest%" /e /njh /njs
if errorlevel 8 (
    echo Copy failed
    exit /b 1
)

for %%f in ("%dest%\*.txt") do echo saved %%~nxf
echo Done`,
  norun: "It needs Windows.",
  gotchas: ["Inside ( ) blocks, %x% keeps the value from before the block. Use setlocal enabledelayedexpansion and !x!.", "Without call, running another batch file never returns.", "Use set \"x=value\" with quotes to avoid stray spaces at the end."],
  docs: [["for", "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/for"], ["if", "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/if"]] });

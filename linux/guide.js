window.GUIDE = {
  id: "linux", name: "Linux Admin", lang: "bash",
  intro: "Services, users, disks and networking on Linux.",
  groups: [
    { name: "System", categories: ["System"] },
    { name: "Network", categories: ["Network"] },
    { name: "Storage", categories: ["Storage"] },
  ],
  picks: [
    ["Start something at boot", "systemd service", "systemd", "Restarts it if it crashes, and keeps logs."],
    ["Run something on a schedule", "systemd timer or cron", "schedule", "cron is quicker to set up; timers keep logs."],
    ["See why a service failed", "journalctl -u name -e", "systemd", "Jumps to the newest lines."],
    ["Reach a machine behind another", "ssh -J", "ssh", "No need to copy keys to the middle machine."],
  ],
  footnote: "Commands are for Debian and Ubuntu unless noted. Most need a real system and administrator rights, so they weren't run here.",
};
window.ENTRIES = [];

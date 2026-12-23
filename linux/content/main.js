ENTRIES.push(
{ id: "systemd", title: "Services & Logs", cat: "System", lang: "ini", tags: ["systemctl", "journalctl", "service", "daemon", "boot", "unit"],
  sum: "systemd starts, stops and watches background programs on most Linux systems.",
  syn: [
    ["systemctl status nginx", "Is it running? Shows recent log lines."],
    ["sudo systemctl start nginx", "Start a service. Also stop, restart, reload."],
    ["sudo systemctl enable --now nginx", "Start now and at every boot."],
    ["systemctl --failed", "What's broken."],
    ["systemctl list-units --type=service", "Everything that's loaded."],
    ["journalctl -u nginx -f", "Follow one service's log."],
    ["journalctl -u nginx -e --since \"1 hour ago\"", "Jump to the end of the last hour."],
    ["journalctl -b -p err", "Errors since the last boot."],
    ["sudo systemctl edit nginx", "Override settings safely."],
    ["sudo systemctl daemon-reload", "After changing a unit file by hand."],
  ],
  code: String.raw`# /etc/systemd/system/myapp.service
[Unit]
Description=My app
After=network-online.target
Wants=network-online.target

[Service]
User=myapp
WorkingDirectory=/opt/myapp
ExecStart=/opt/myapp/.venv/bin/python app.py
Restart=on-failure
RestartSec=5
EnvironmentFile=/etc/myapp.env

[Install]
WantedBy=multi-user.target

# Then:
#   sudo systemctl daemon-reload
#   sudo systemctl enable --now myapp`,
  norun: "It needs a real system with administrator rights.",
  gotchas: ["enable alone doesn't start the service, and start alone doesn't survive a reboot. Use enable --now.", "ExecStart needs a full path and isn't run by a shell, so | and > don't work in it."],
  docs: [["systemctl manual", "https://man7.org/linux/man-pages/man1/systemctl.1.html"], ["systemd.service manual", "https://man7.org/linux/man-pages/man5/systemd.service.5.html"], ["journalctl manual", "https://man7.org/linux/man-pages/man1/journalctl.1.html"]] },
{ id: "packages", title: "Install & Update Software", cat: "System", tags: ["apt", "dnf", "pacman", "brew", "upgrade", "uninstall"],
  sum: "The package manager depends on the distribution.",
  syn: [
    ["sudo apt update && sudo apt upgrade", "Debian, Ubuntu: refresh the list, then update."],
    ["sudo apt install name, sudo apt remove name", "Install, uninstall."],
    ["apt search word, apt show name", "Find, details."],
    ["sudo apt autoremove", "Remove leftovers."],
    ["dpkg -L name, dpkg -S /path/file", "Files in a package; which package owns a file."],
    ["sudo dnf install name, sudo dnf upgrade", "Fedora, Red Hat."],
    ["sudo pacman -S name, sudo pacman -Syu", "Arch: install; update everything."],
    ["brew install name, brew upgrade", "Homebrew on macOS."],
  ],
  gotchas: ["apt upgrade before apt update uses an old list.", "Prefer your distribution's packages or the maker's official repository over random install scripts."],
  docs: [["Ubuntu: package management", "https://ubuntu.com/server/docs/how-to/software/package-management/"], ["Homebrew documentation", "https://docs.brew.sh/"]] },
{ id: "users-groups", title: "Users & Groups", cat: "System", tags: ["adduser", "usermod", "passwd", "sudoers", "id", "groups"],
  sum: "Create accounts and decide what they're allowed to do.",
  syn: [
    ["sudo adduser ada", "Create a user (Debian, Ubuntu)."],
    ["sudo useradd -m -s /bin/bash ada", "The same on any distribution."],
    ["sudo passwd ada", "Set a password."],
    ["sudo usermod -aG docker ada", "Add to a group."],
    ["id ada, groups", "User ID and groups."],
    ["sudo deluser ada", "Delete (userdel elsewhere)."],
    ["su - ada, sudo -i", "Become another user; become root."],
    ["sudo visudo", "Edit sudo rules with a syntax check."],
  ],
  gotchas: ["Always use -aG together. usermod -G without -a removes the user from their other groups.", "New groups take effect after logging in again.", "Being in the docker group is as powerful as being root."],
  docs: [["usermod manual", "https://man7.org/linux/man-pages/man8/usermod.8.html"], ["Docker: manage Docker as a non-root user", "https://docs.docker.com/engine/install/linux-postinstall/"]] },
{ id: "schedule", title: "Scheduled Jobs", cat: "System", tags: ["cron", "crontab", "timer", "schedule", "at"],
  sum: "Run commands at set times with cron or systemd timers.",
  syn: [
    ["crontab -e, crontab -l", "Edit, show your jobs."],
    ["minute hour day month weekday command", "The five time fields."],
    ["30 2 * * * /opt/backup.sh", "Every day at 2:30."],
    ["*/15 * * * * cmd", "Every 15 minutes."],
    ["0 9 * * 1-5 cmd", "Weekdays at 9:00."],
    ["@reboot cmd, @daily cmd", "At startup; at midnight."],
    ["cmd >> /var/log/job.log 2>&1", "Keep the output."],
    ["systemctl list-timers", "systemd timers and their next run."],
    ["OnCalendar=*-*-* 02:30:00", "The time setting in a .timer file."],
  ],
  gotchas: ["cron runs with a very short PATH. Use full paths.", "% is special in a crontab. Write \\%.", "Jobs don't run while the computer is off. Persistent=true in a systemd timer makes up a missed run."],
  docs: [["crontab manual", "https://man7.org/linux/man-pages/man5/crontab.5.html"], ["systemd.timer manual", "https://man7.org/linux/man-pages/man5/systemd.timer.5.html"], ["crontab.guru: check a schedule", "https://crontab.guru/"]] },
{ id: "system-info", title: "What's Going On? CPU, Memory, Hardware", cat: "System", tags: ["top", "htop", "free", "uptime", "lsblk", "dmesg", "uname", "version"],
  sum: "First commands to run when a machine is slow or new to you.",
  syn: [
    ["htop, top", "Live processes. In top, press M to sort by memory."],
    ["free -h", "Memory. Look at 'available', not 'free'."],
    ["uptime", "Load averages over 1, 5 and 15 minutes."],
    ["df -h, du -sh * | sort -h", "Disk space; biggest folders here."],
    ["lscpu, lsblk, lsusb, lspci", "CPU, disks, USB, PCI devices."],
    ["uname -r, cat /etc/os-release", "Kernel; distribution."],
    ["sudo dmesg -T | tail", "Recent kernel messages, such as a USB device or disk error."],
    ["hostnamectl, timedatectl", "Name and clock settings."],
    ["sensors", "Temperatures (lm-sensors package)."],
  ],
  gotchas: ["Compare load with the number of cores: a load of 8 is fine on 8 cores.", "Linux uses spare memory as cache, so a low 'free' number is normal."],
  docs: [["free manual", "https://man7.org/linux/man-pages/man1/free.1.html"], ["top manual", "https://man7.org/linux/man-pages/man1/top.1.html"]] },
{ id: "ssh", title: "SSH Keys, Config & Tunnels", cat: "Network", lang: "text", tags: ["ssh", "ssh-keygen", "key", "tunnel", "port forward", "jump", "scp", "sftp"],
  sum: "Log in to other machines without passwords, and reach services through them.",
  syn: [
    ["ssh-keygen -t ed25519 -C \"laptop\"", "Create a key pair."],
    ["ssh-copy-id user@host", "Install your public key there."],
    ["ssh user@host -p 2222", "Different port."],
    ["ssh -L 8080:localhost:80 user@host", "Tunnel: open the server's port 80 as localhost:8080 here."],
    ["ssh -R 9000:localhost:3000 user@host", "Reverse tunnel: share your port 3000 as port 9000 on the server."],
    ["ssh -J jump@gateway user@inside", "Through a middle machine."],
    ["scp file user@host:path, sftp user@host", "Copy one file; browse and copy."],
    ["ssh -v user@host", "Show why it won't connect."],
    ["ssh-keygen -R host", "Forget an old host key."],
    ["Enter ~ .", "Close a frozen session (press the three keys in order)."],
  ],
  code: String.raw`# ~/.ssh/config: then just type "ssh nas"
Host nas
    HostName 192.168.1.50
    User ada
    IdentityFile ~/.ssh/id_ed25519

Host lab-*
    ProxyJump nas
    User admin`,
  norun: "It's a settings file.",
  gotchas: ["Keys are ignored if permissions are too open: chmod 700 ~/.ssh and chmod 600 on the private key.", "Share only the .pub file. Never the private key.", "After turning off password logins on a server, test a new session before closing the one you're in."],
  docs: [["ssh manual", "https://man.openbsd.org/ssh"], ["ssh_config manual", "https://man.openbsd.org/ssh_config"]] },
{ id: "networking", title: "Network Troubleshooting", cat: "Network", tags: ["ip", "ss", "ping", "curl", "dig", "port", "dns", "firewall", "ufw"],
  sum: "Work outward: my address, the router, the internet, DNS, then the service.",
  syn: [
    ["ip a, ip r", "My addresses; my routes and gateway."],
    ["ping -c 4 192.168.1.1", "Can I reach it?"],
    ["dig example.com +short, resolvectl status", "Look up a name; which DNS server I use."],
    ["ss -tulpn", "Which programs are listening on which ports (add sudo)."],
    ["curl -I https://example.com", "Just the response headers."],
    ["curl -v telnet://host:5432, nc -zv host 5432", "Is that port open?"],
    ["traceroute host, mtr host", "Where does it stop?"],
    ["sudo ufw allow 22/tcp, sudo ufw enable", "Ubuntu firewall: open a port, turn it on."],
    ["sudo ufw status numbered", "Rules, with numbers for deleting."],
    ["ip neigh", "Devices seen on the local network."],
  ],
  gotchas: ["Allow SSH before turning on a firewall on a remote machine, or you'll lock yourself out.", "A service listening on 127.0.0.1 can't be reached from other machines. It needs 0.0.0.0 or a specific address.", "macOS has ifconfig and lsof -i -P instead of ip and ss."],
  docs: [["ss manual", "https://man7.org/linux/man-pages/man8/ss.8.html"], ["Ubuntu: firewall", "https://ubuntu.com/server/docs/how-to/security/firewalls/"], ["curl manual", "https://curl.se/docs/manpage.html"]] },
{ id: "disks", title: "Disks & Mounting", cat: "Storage", tags: ["mount", "fstab", "lsblk", "format", "usb", "nfs", "mkfs", "smart"],
  sum: "Find a disk, format it, and attach it to a folder.",
  syn: [
    ["lsblk -f", "Disks, partitions, file systems and IDs."],
    ["sudo mount /dev/sdb1 /mnt/usb", "Attach to an existing folder."],
    ["sudo umount /mnt/usb", "Detach before unplugging."],
    ["sudo mkfs.ext4 /dev/sdb1", "Format. Erases everything on it."],
    ["UUID=... /data ext4 defaults,nofail 0 2", "Line in /etc/fstab to mount at boot."],
    ["sudo findmnt --verify", "Check fstab before rebooting."],
    ["sudo mount -t nfs nas:/share /mnt/nas", "Network share (nfs-common package)."],
    ["sudo smartctl -a /dev/sda", "Disk health (smartmontools package)."],
  ],
  gotchas: ["Check the device name twice with lsblk before mkfs or dd. There is no undo.", "Use the UUID in fstab. Names such as sdb can change between boots.", "A bad fstab line can stop the system from booting. nofail avoids that for extra disks.", "'target is busy' means a program is using it: sudo lsof +f -- /mnt/usb."],
  docs: [["mount manual", "https://man7.org/linux/man-pages/man8/mount.8.html"], ["fstab manual", "https://man7.org/linux/man-pages/man5/fstab.5.html"]] },
{ id: "archives", title: "Archives & Backups", cat: "Storage", tags: ["tar", "zip", "gzip", "unzip", "rsync", "compress", "extract", "checksum"],
  sum: "Pack, unpack, copy and verify.",
  syn: [
    ["tar czf out.tar.gz folder/", "Create (c), gzip (z), to a file (f)."],
    ["tar xzf out.tar.gz -C dest/", "Extract (x) into a folder."],
    ["tar tzf out.tar.gz", "List (t) without extracting."],
    ["zip -r out.zip folder/, unzip out.zip", "Zip, for sharing with Windows."],
    ["rsync -avh --delete src/ dest/", "Make dest identical to src. Add -n to preview."],
    ["rsync -avz src/ user@host:/backup/", "To another machine."],
    ["sha256sum file, sha256sum -c sums.txt", "Checksum; verify."],
  ],
  code: String.raw`mkdir -p data/sub
echo one > data/a.txt
echo two > data/sub/b.txt

tar czf backup.tar.gz data
tar tzf backup.tar.gz | sort

mkdir restore
tar xzf backup.tar.gz -C restore
cat restore/data/sub/b.txt

sha256sum data/a.txt > sums.txt
sha256sum -c sums.txt`,
  gotchas: ["rsync --delete removes files at the destination. Preview with -n first.", "A trailing slash matters to rsync: src/ copies the contents, src copies the folder.", "A backup you've never restored is a guess. Test it."],
  docs: [["GNU tar manual", "https://www.gnu.org/software/tar/manual/tar.html"], ["rsync manual", "https://download.samba.org/pub/rsync/rsync.1"]] });

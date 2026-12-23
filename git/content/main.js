ENTRIES.push(
{ id: "git-setup", title: "Set Up & Start a Repository", cat: "Everyday", tags: ["config", "init", "clone", "email", "ssh"],
  sum: "Tell Git who you are once, then create or copy a repository.",
  syn: [
    ["git config --global user.name \"Ada\"", "Your name on commits."],
    ["git config --global user.email \"ada@example.com\"", "Your email on commits."],
    ["git config --global init.defaultBranch main", "Name new repositories' first branch main."],
    ["git config --list --show-origin", "All settings, and the file each comes from."],
    ["git init", "Start a repository in this folder."],
    ["git clone URL", "Copy one from GitHub."],
    ["git clone --depth 1 URL", "Only the latest version; faster."],
  ],
  code: String.raw`git init -q -b main project
cd project
echo "# Project" > README.md
git add README.md
git commit -q -m "First commit"
git log --oneline
git status`,
  gotchas: ["GitHub no longer accepts your account password from the command line. Use an SSH key, a personal access token, or gh auth login.", "Commits use the email in your config. If it doesn't match your GitHub account, they won't be linked to you."],
  docs: [["Pro Git: first-time setup", "https://git-scm.com/book/en/v2/Getting-Started-First-Time-Git-Setup"], ["git config", "https://git-scm.com/docs/git-config"]] },
{ id: "git-everyday", title: "Status, Add, Commit, Diff", cat: "Everyday", tags: ["stage", "staging", "save", "amend", "unstage"],
  sum: "Changes go from your files to the staging area (add) and then into history (commit).",
  syn: [
    ["git status -s", "Short summary. Left column is staged, right column isn't."],
    ["git add file, git add .", "Stage a file; stage everything here."],
    ["git add -p", "Choose which parts of a file to stage."],
    ["git commit -m \"message\"", "Save what's staged."],
    ["git commit -am \"message\"", "Stage changed tracked files and commit."],
    ["git commit --amend", "Fix the last commit (before pushing)."],
    ["git diff, git diff --staged", "Not staged yet; staged."],
    ["git rm file, git mv old new", "Delete or rename, and stage it."],
  ],
  code: String.raw`git init -q -b main demo && cd demo
printf 'one\ntwo\n' > notes.txt
git add . && git commit -q -m "Add notes"

printf 'one\nTWO\n' > notes.txt
echo "draft" > new.txt
git status -s
git diff --stat

git add notes.txt
git status -s
git commit -q -m "Capitalize two"
git show --stat --format='%h %s'`,
  gotchas: ["git add records the file as it is now. If you edit it again before committing, add it again.", "git commit -am skips new files, because they aren't tracked yet."],
  docs: [["Pro Git: recording changes", "https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository"], ["git commit", "https://git-scm.com/docs/git-commit"]], see: ["git-undo", "git-ignore"] },
{ id: "git-branches", title: "Branches & Merging", cat: "Everyday", tags: ["branch", "switch", "checkout", "merge", "conflict"],
  sum: "A branch is a movable name for a line of work. Merge brings another branch's commits into the current one.",
  syn: [
    ["git switch -c feature", "Create a branch and go to it (older: git checkout -b)."],
    ["git switch main, git switch -", "Go to a branch; back to the previous one."],
    ["git branch -vv, git branch -a", "List with details; include remote ones."],
    ["git merge feature", "Bring feature into the current branch."],
    ["git merge --abort", "Give up on a merge with conflicts."],
    ["git branch -d feature, -D", "Delete if merged; delete anyway."],
    ["git branch -m new-name", "Rename the current branch."],
    ["git push origin --delete feature", "Delete it on GitHub."],
  ],
  code: String.raw`git init -q -b main demo && cd demo
echo "color: blue" > style.txt
git add . && git commit -q -m "Start"

git switch -q -c feature
echo "color: teal" > style.txt
git commit -qam "Use teal"

git switch -q main
echo "color: red" > style.txt
git commit -qam "Use red"

git merge feature || cat style.txt
echo "color: teal" > style.txt      # edit the file to what you want
git add style.txt
git commit -q -m "Merge feature"
git log --oneline --graph`,
  gotchas: ["To resolve a conflict: edit the file, remove the <<<<<<<, ======= and >>>>>>> lines, git add it, then commit.", "Commit or stash before switching. Git refuses if the switch would overwrite your changes."],
  docs: [["Pro Git: basic branching and merging", "https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging"], ["git switch", "https://git-scm.com/docs/git-switch"]], see: ["git-rebase"] },
{ id: "git-ignore", title: ".gitignore", cat: "Everyday", tags: ["ignore", "secrets", "untrack", "node_modules"],
  sum: "List files Git should leave alone: build output, dependencies, secrets and editor files.",
  syn: [
    ["*.log", "Every .log file, in any folder."],
    ["build/", "A folder and everything in it."],
    ["/config.json", "Only in the folder that holds this .gitignore."],
    ["!keep.log", "Exception to an earlier rule."],
    ["**/temp", "temp at any depth."],
    ["git check-ignore -v file", "Which rule ignores this file?"],
    ["git rm --cached file", "Stop tracking it but keep it on disk."],
    ["git status --ignored", "Show ignored files too."],
  ],
  code: String.raw`git init -q -b main demo && cd demo
mkdir build && touch build/app.o debug.log keep.log main.c .env
cat > .gitignore <<'EOF'
build/
*.log
!keep.log
.env
EOF
git status -s
git check-ignore -v debug.log`,
  gotchas: ["Ignoring a file that's already tracked does nothing until you git rm --cached it.", "If you committed a password or key, ignoring the file now isn't enough: it's still in the history. Replace the secret."],
  docs: [["gitignore", "https://git-scm.com/docs/gitignore"], ["Templates for many languages", "https://github.com/github/gitignore"]] },
{ id: "git-undo", title: "Undo Almost Anything", cat: "Fixing things", tags: ["reset", "restore", "revert", "reflog", "recover", "discard", "mistake"],
  sum: "Pick by what you want to undo, and by whether you've already pushed it.",
  syn: [
    ["git restore file", "Throw away unstaged edits. Can't be undone."],
    ["git restore --staged file", "Unstage, keep the edits."],
    ["git restore --source HEAD~2 file", "Get an older version of a file."],
    ["git reset --soft HEAD~1", "Undo the last commit, keep changes staged."],
    ["git reset HEAD~1", "Undo the last commit, keep changes unstaged."],
    ["git reset --hard HEAD~1", "Undo the last commit and delete the changes."],
    ["git revert COMMIT", "New commit that reverses an old one. Safe after pushing."],
    ["git reflog", "Where HEAD has been, for finding lost commits."],
    ["git clean -nd, git clean -fd", "List untracked files; delete them."],
  ],
  code: String.raw`git init -q -b main demo && cd demo
echo "v1" > app.txt && git add . && git commit -q -m "Version 1"
echo "v2" > app.txt && git commit -qam "Version 2"

echo "oops" > app.txt
git restore app.txt
cat app.txt

git reset -q --soft HEAD~1           # undo the commit, keep the work
git status -s
git commit -q -m "Version 2, better message"

git reset -q --hard HEAD~1           # a mistake: the commit is gone
git log --oneline
git reset -q --hard 'HEAD@{1}'       # the reflog brings it back
git log --oneline

git revert --no-edit HEAD > /dev/null
git log --format=%s
cat app.txt`,
  gotchas: ["reset --hard and restore delete uncommitted work for good. The reflog only remembers commits.", "Don't reset commits you've pushed to a shared branch. Use revert."],
  docs: [["Pro Git: undoing things", "https://git-scm.com/book/en/v2/Git-Basics-Undoing-Things"], ["git reset", "https://git-scm.com/docs/git-reset"], ["git reflog", "https://git-scm.com/docs/git-reflog"]] },
{ id: "git-stash", title: "Stash & Worktrees", cat: "Fixing things", tags: ["stash", "worktree", "switch", "temporary"],
  sum: "Put unfinished work aside, or check out a second branch in another folder.",
  syn: [
    ["git stash push -m \"note\"", "Save changes and clean the folder."],
    ["git stash -u", "Include new files."],
    ["git stash list", "What's saved."],
    ["git stash pop", "Bring the latest back and drop it."],
    ["git stash apply stash@{1}", "Bring one back and keep it."],
    ["git stash drop, git stash clear", "Delete one; delete all."],
    ["git worktree add ../fix main", "Another branch in another folder."],
    ["git worktree remove ../fix", "Remove it."],
  ],
  code: String.raw`git init -q -b main demo && cd demo
echo "a" > file.txt && git add . && git commit -q -m "Start"

echo "half done" > file.txt
git stash push -q -m "new idea"
cat file.txt
git stash list
git stash pop -q
cat file.txt`,
  gotchas: ["git stash leaves new, untracked files behind unless you add -u.", "Stashes are easy to forget. For anything longer than an hour, commit to a branch."],
  docs: [["git stash", "https://git-scm.com/docs/git-stash"], ["git worktree", "https://git-scm.com/docs/git-worktree"]] },
{ id: "git-history", title: "Search History", cat: "Fixing things", tags: ["log", "blame", "bisect", "show", "grep", "find commit"],
  sum: "Find out what changed, when, and by whom.",
  syn: [
    ["git log --oneline --graph --all", "Compact picture of every branch."],
    ["git log -p file", "Each change to one file."],
    ["git log --since=\"2 weeks ago\" --author=Ada", "Filter by time and person."],
    ["git log -S\"function_name\"", "Commits that added or removed this text."],
    ["git log --grep=\"fix\"", "Search the messages."],
    ["git show COMMIT", "One commit in full."],
    ["git blame -L 10,20 file", "Who last changed each line."],
    ["git diff main...feature", "What feature changed since it split off."],
    ["git bisect start, bad, good COMMIT", "Find the commit that broke something."],
  ],
  code: String.raw`git init -q -b main demo && cd demo
echo "total = 0" > calc.txt && git add . && git commit -q -m "Add total"
echo "rate = 5" >> calc.txt && git commit -qam "Add rate"
echo "tax = 7" >> calc.txt && git commit -qam "Add tax"

git log --oneline -n 2
git log -S"rate" --format='%s'
git blame -s calc.txt

# Let Git find the first commit that contains "tax"
git bisect start HEAD HEAD~2 > /dev/null
git bisect run sh -c '! grep -q tax calc.txt' | grep 'first bad'`,
  gotchas: ["Press q to leave the log viewer.", "With git bisect run, the script must exit 0 for good and 1 for bad. Finish with git bisect reset."],
  docs: [["git log", "https://git-scm.com/docs/git-log"], ["git bisect", "https://git-scm.com/docs/git-bisect"]] },
{ id: "git-rebase", title: "Rebase & Cherry-Pick", cat: "Fixing things", tags: ["rebase", "squash", "interactive", "cherry-pick", "linear"],
  sum: "Rebase replays your commits on top of another branch. Cherry-pick copies single commits.",
  syn: [
    ["git rebase main", "Replay this branch on top of main."],
    ["git rebase -i HEAD~3", "Reorder, combine or edit the last 3 commits."],
    ["pick, reword, squash, fixup, drop", "What to do with each commit in -i."],
    ["git rebase --continue, --abort", "After fixing a conflict; give up."],
    ["git cherry-pick COMMIT", "Copy one commit here."],
    ["git pull --rebase", "Update without a merge commit."],
    ["git push --force-with-lease", "Push a rewritten branch; refuses if someone else pushed."],
  ],
  code: String.raw`git init -q -b main demo && cd demo
echo a > a.txt && git add . && git commit -q -m "A"
git switch -q -c feature
echo f > f.txt && git add . && git commit -q -m "Feature"
git switch -q main
echo b > b.txt && git add . && git commit -q -m "B"

git switch -q feature
git rebase -q main
git log --format=%s --graph        # one straight line`,
  gotchas: ["Rebasing makes new commits. Don't rebase a branch others are using.", "Prefer --force-with-lease over --force."],
  docs: [["Pro Git: rebasing", "https://git-scm.com/book/en/v2/Git-Branching-Rebasing"], ["git rebase", "https://git-scm.com/docs/git-rebase"]] },
{ id: "git-remotes", title: "Remotes, Push & Pull", cat: "Sharing", tags: ["push", "pull", "fetch", "origin", "upstream", "remote"],
  sum: "origin is the usual name for the copy on GitHub. fetch looks, pull updates, push sends.",
  syn: [
    ["git remote -v", "Show remotes."],
    ["git remote add origin URL", "Connect to a remote."],
    ["git remote set-url origin URL", "Change its address."],
    ["git push -u origin main", "First push; remembers where to push."],
    ["git push, git pull", "Send, update."],
    ["git fetch --prune", "Download without changing your files; forget deleted branches."],
    ["git log origin/main..", "What you have that GitHub doesn't."],
    ["git tag v1.0 && git push --tags", "Mark a release and share it."],
  ],
  code: String.raw`git init -q --bare -b main server.git          # stands in for GitHub
git clone -q server.git laptop 2> /dev/null
cd laptop
echo "hi" > file.txt && git add . && git commit -q -m "From laptop"
git push -q -u origin HEAD

git clone -q ../server.git ../desktop
cd ../desktop
echo "more" >> file.txt && git commit -qam "From desktop"
git push -q

cd ../laptop
git fetch -q
git status -sb
git pull -q
git log --format=%s`,
  gotchas: ["'rejected (non-fast-forward)' means GitHub has commits you don't. Pull first, then push.", "Tags aren't pushed unless you ask."],
  docs: [["Pro Git: working with remotes", "https://git-scm.com/book/en/v2/Git-Basics-Working-with-Remotes"], ["git push", "https://git-scm.com/docs/git-push"]] },
{ id: "github-cli", title: "GitHub from the Command Line", cat: "Sharing", tags: ["gh", "pull request", "pages", "issue", "release", "actions"],
  sum: "gh, GitHub's own tool, handles repositories, pull requests and releases without a browser.",
  syn: [
    ["gh auth login", "Sign in, and set up Git to use it."],
    ["gh repo create name --public --source=. --push", "Put this folder on GitHub."],
    ["gh repo clone owner/name", "Clone."],
    ["gh pr create --fill", "Open a pull request from your commits."],
    ["gh pr checkout 12, gh pr merge 12 --squash", "Try one; merge it."],
    ["gh issue create, gh issue list", "Issues."],
    ["gh run list, gh run view --log-failed", "Check Actions runs; see why one failed."],
    ["gh release create v1.0 file.zip", "Publish a release."],
    ["gh browse", "Open this repository in the browser."],
  ],
  gotchas: ["For GitHub Pages: repository Settings, Pages, Deploy from a branch.", "Forking first is only needed when you can't push to the repository."],
  docs: [["GitHub CLI manual", "https://cli.github.com/manual/"], ["GitHub Pages quickstart", "https://docs.github.com/en/pages/quickstart"]] });

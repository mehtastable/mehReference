window.GUIDE = {
  id: "git", name: "Git & GitHub", lang: "bash",
  intro: "Save, undo, branch and share your work.",
  groups: [
    { name: "Everyday", categories: ["Everyday"] },
    { name: "Fixing things", categories: ["Fixing things"] },
    { name: "Sharing", categories: ["Sharing"] },
  ],
  picks: [
    ["Undo the last commit, keep the work", "git reset --soft HEAD~1", "git-undo", "Only for commits you haven't pushed."],
    ["Undo a commit you already pushed", "git revert", "git-undo", "Adds an opposite commit, so nobody's history breaks."],
    ["Set work aside for a minute", "git stash", "git-stash", "Brings it back with git stash pop."],
    ["Get back something you lost", "git reflog", "git-undo", "Lists where HEAD has been."],
    ["Find the commit that broke it", "git bisect", "git-history", "Binary search through history."],
  ],
  footnote: "Examples were run with Git 2.43.",
  more: [
    ["Pro Git", "https://git-scm.com/book/en/v2", "The official book, free."],
    ["Learn Git Branching", "https://learngitbranching.js.org/", "Practice branches as a puzzle game."],
    ["GitHub documentation", "https://docs.github.com/", "Everything on GitHub itself."],
  ],
};
window.ENTRIES = [];

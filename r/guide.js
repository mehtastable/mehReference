window.GUIDE = {
  id: "r", name: "R", lang: "r",
  intro: "Tables, statistics and charts.",
  groups: [
    { name: "Basics", categories: ["Basics"] },
    { name: "Tables", categories: ["Tables"] },
    { name: "Results", categories: ["Results"] },
    { name: "Tools", categories: ["Tools"] },
  ],
  picks: [
    ["Values of one type", "vector, c()", "r-vectors", "Math works on all of them at once."],
    ["A table", "data.frame or tibble", "r-data-frames", "Each column is a vector."],
    ["Mixed things under names", "list()", "r-apply", "What most models give back."],
    ["Filter, group and summarize", "dplyr", "r-dplyr", "Easier to read than brackets."],
    ["A chart to look at once", "plot(), hist()", "r-ggplot", "Built in."],
    ["A chart to publish", "ggplot2", "r-ggplot", ""],
    ["Compare two groups", "t.test()", "r-stats", "wilcox.test() when the data is far from normal."],
  ],
  footnote: "Tested with R 4.3, dplyr 1.1, tidyr and ggplot2. The |> pipe needs R 4.1 or newer.",
  more: [
    ["R for Data Science", "https://r4ds.hadley.nz/", "Free book. The best next step."],
    ["Advanced R", "https://adv-r.hadley.nz/", "Free book on how the language works."],
    ["CRAN manuals", "https://cran.r-project.org/manuals.html", "The official ones."],
    ["Posit cheat sheets", "https://posit.co/resources/cheatsheets/", "One-page summaries of popular packages."],
  ],
};
window.ENTRIES = [];

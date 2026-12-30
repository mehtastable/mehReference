window.GUIDE = {
  id: "spss", name: "SPSS", lang: "spss",
  intro: "Syntax and menus for survey and research data, and which test to use.",
  groups: [
    { name: "Choose", categories: ["Choose"] },
    { name: "Prepare data", categories: ["Prepare data"] },
    { name: "Analyze", categories: ["Analyze"] },
    { name: "Tools", categories: ["Tools"] },
  ],
  picks: [
    ["Compare the averages of 2 groups", "Independent-samples t test", "spss-compare", "Mann-Whitney when it's far from normal."],
    ["The same people, before and after", "Paired t test", "spss-compare", "Wilcoxon when it's far from normal."],
    ["Compare 3 or more groups", "One-way ANOVA + post hoc", "spss-anova", "Kruskal-Wallis when it's far from normal."],
    ["Are two categories related?", "Crosstabs, chi-square", "spss-tables", "Fisher's exact test for small counts."],
    ["Do two numbers move together?", "Correlation", "spss-regression", "Spearman for ranks and rating scales."],
    ["Predict a number", "Linear regression", "spss-regression", ""],
    ["Predict yes or no", "Logistic regression", "spss-regression", ""],
    ["Do these questions measure one thing?", "Cronbach's alpha", "spss-scales", ""],
  ],
  footnote: "Outputs come from PSPP 2.0, a free program that reads SPSS syntax, not from SPSS itself. SPSS shows the same numbers in nicer tables, sometimes with extra columns. Menu names are from recent versions of SPSS and can move.",
};
window.ENTRIES = [];

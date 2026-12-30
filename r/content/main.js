ENTRIES.push(
{ id: "r-basics", title: "Variables, Types & Math", cat: "Basics", tags: ["assign", "arrow", "class", "as.numeric", "NA", "NULL", "help", "print", "cat", "round", "is.na"],
  sum: "Store with <-. Numbers are decimals unless you add an L.",
  syn: [
    ["x <- 5", "Store. = works too."],
    ["class(x), str(x)", "What it is; what's inside."],
    ["7 %/% 2, 7 %% 2, 2^3", "Whole division 3; remainder 1; power 8."],
    ["sqrt(x), exp(x), log(x), log10(x), abs(x)", "log is natural."],
    ["round(x, 2), signif(x, 3), ceiling(x), floor(x)", "Rounding."],
    ["as.numeric(\"5\"), as.integer(x), as.character(x)", "Convert."],
    ["5L, 1e-3, TRUE, NA, NULL, Inf, NaN", "Whole number; 0.001; true; missing; nothing; infinite; not a number."],
    ["is.na(x), is.null(x)", "Test for missing. x == NA never works."],
    ["cat(\"n =\", n, \"\\n\"), print(x)", "Show text; show anything."],
    ["?mean, ??regression, example(mean)", "Help; search the help; run its examples."],
    ["ls(), rm(x)", "List your variables; delete one."],
  ],
  code: String.raw`x <- c(4, NA, 7)
mean(x)
mean(x, na.rm = TRUE)
is.na(x)

class(5); class(5L); class("5"); class(TRUE)
0.1 + 0.2 == 0.3
isTRUE(all.equal(0.1 + 0.2, 0.3))
round(2.5); round(3.5)
str(list(a = 1, b = "two"))`,
  gotchas: ["Most functions give NA if any value is missing. Add na.rm = TRUE.", "round(2.5) is 2: R rounds halves to the even number.", "Never compare decimals with ==. Use all.equal() or a small tolerance."],
  docs: [["An Introduction to R", "https://cran.r-project.org/doc/manuals/r-release/R-intro.html"], ["R reference card (PDF)", "https://cran.r-project.org/doc/contrib/Short-refcard.pdf"]], see: ["r-vectors"] },
{ id: "r-vectors", title: "Vectors & Factors", cat: "Basics", tags: ["c", "seq", "rep", "which", "sort", "order", "factor", "levels", "index", "names", "in", "unique", "table"],
  sum: "Positions start at 1. Leave out the loop: math and tests work on the whole vector.",
  syn: [
    ["c(3, 5, 8), 1:5, seq(0, 1, by = 0.25), rep(0, 10)", "Make one."],
    ["x[1], x[2:3], x[-1], x[length(x)]", "First; some; all but the first; last."],
    ["x[x > 4], which(x > 4)", "Values that pass; their positions."],
    ["x[c(TRUE, FALSE)]", "Every second one."],
    ["names(x) <- c(\"a\", \"b\"), x[\"a\"]", "Names, and picking by name."],
    ["length(x), sum(x), mean(x), range(x), var(x), sd(x)", "Summaries."],
    ["sort(x, decreasing = TRUE), order(x), rev(x)", "Sort; the positions that would sort it; reverse."],
    ["unique(x), duplicated(x), table(x)", "Different values; repeats; counts."],
    ["5 %in% x, any(x > 5), all(x > 0)", "Is it there; at least one; every one."],
    ["cumsum(x), diff(x)", "Running total; steps between neighbors."],
    ["factor(x, levels = c(\"low\", \"high\"))", "Categories, in your order."],
    ["cut(x, breaks = c(0, 10, 20))", "Numbers into groups."],
  ],
  code: String.raw`x <- c(a = 5, b = 3, c = 9, d = 3)
x[x > 3]
which(x == max(x))
sort(x)
table(x)
diff(c(1, 4, 9, 16))

size <- factor(c("low", "high", "low"), levels = c("low", "high"))
size
levels(size)
as.integer(size)
cut(c(3, 12, 20), breaks = c(0, 10, 20), labels = c("small", "large"))`,
  gotchas: ["1:length(x) is 1, 0 when x is empty. Use seq_along(x).", "Different lengths don't fail: the shorter one repeats. R only warns when it doesn't fit evenly.", "To turn a factor of numbers back into numbers: as.numeric(as.character(f)). as.numeric(f) gives the level numbers."],
  docs: [["Advanced R: vectors", "https://adv-r.hadley.nz/vectors-chap.html"], ["R for Data Science: factors", "https://r4ds.hadley.nz/factors.html"]], see: ["r-data-frames"] },
{ id: "r-control", title: "if, Loops & Functions", cat: "Basics", tags: ["for", "while", "ifelse", "function", "return", "switch", "tryCatch", "stop", "warning", "pipe", "anonymous", "default"],
  sum: "The last value in a function is its result.",
  syn: [
    ["if (x > 0) { } else { }", "One condition. && and || join two."],
    ["ifelse(x > 0, \"yes\", \"no\")", "For a whole vector."],
    ["switch(kind, led = 2, 0)", "Pick by name; the last is the default."],
    ["for (i in seq_along(x)) { }", "Go through positions. for (v in x) goes through values."],
    ["while (TRUE) { break }, next", "Repeat; leave; skip."],
    ["f <- function(x, digits = 1) { }", "Define, with a default."],
    ["\\(x) x + 1", "Short function without a name."],
    ["f(...)", "Pass any extra inputs along."],
    ["x |> sort() |> head(3)", "Pipe: feed the result into the next function."],
    ["stop(\"bad input\"), warning(\"odd\")", "Raise an error; warn."],
    ["tryCatch(expr, error = function(e) NA)", "Handle an error."],
    ["stopifnot(is.numeric(x))", "Check the input."],
  ],
  code: String.raw`grade <- function(score, pass = 60) {
  stopifnot(is.numeric(score))
  ifelse(score >= pass, "pass", "fail")
}
grade(c(85, 40))
grade(55, pass = 50)

safe_log <- function(x) {
  tryCatch(log(x), error = function(e) NA, warning = function(w) NaN)
}
safe_log(-1)
safe_log("a")

c(5, 2, 9, 1) |> sort() |> head(2)
sapply(1:4, \(n) n^2)`,
  gotchas: ["if takes one TRUE or FALSE. With a vector it's an error since R 4.2; use ifelse, any or all.", "Growing a vector inside a loop is slow. Make it full size first: numeric(n)."],
  docs: [["R for Data Science: functions", "https://r4ds.hadley.nz/functions.html"], ["Advanced R: conditions", "https://adv-r.hadley.nz/conditions.html"]], see: ["r-apply"] },
{ id: "r-apply", title: "Lists & the apply Family", cat: "Basics", tags: ["list", "lapply", "sapply", "vapply", "apply", "map", "purrr", "do.call", "Reduce", "double brackets", "matrix"],
  sum: "A list can hold anything. lapply and friends run a function on every item.",
  syn: [
    ["l <- list(name = \"Ana\", laps = c(61, 60))", "Make a list."],
    ["l$name, l[[\"laps\"]], l[[1]]", "Take one item out."],
    ["l[\"name\"]", "A smaller list, not the item."],
    ["l$team <- \"red\", l$team <- NULL", "Add; delete."],
    ["lapply(x, f)", "Result is a list."],
    ["sapply(x, f), vapply(x, f, numeric(1))", "Result is a vector. vapply checks the type."],
    ["mapply(f, x, y)", "Go through two together."],
    ["tapply(x, group, mean)", "One answer per group."],
    ["m <- matrix(1:6, nrow = 2), m[1, ], dim(m)", "Matrix. Fills by column."],
    ["apply(m, 1, sum), apply(m, 2, sum)", "By row; by column."],
    ["m %*% t(m), solve(a, b)", "Matrix multiplication; solve equations."],
    ["do.call(rbind, list_of_rows)", "Stack a list of tables into one."],
  ],
  code: String.raw`laps <- list(Ana = c(61.2, 60.9), Ben = c(63.9, 61.8, 62.0))
sapply(laps, min)
lapply(laps, length)$Ben

tapply(c(5, 7, 1, 3), c("a", "a", "b", "b"), mean)

m <- matrix(1:6, nrow = 2)
m
apply(m, 1, sum)
solve(matrix(c(2, 1, 1, 3), 2), c(3, 5))

rows <- lapply(1:2, \(i) data.frame(id = i, square = i^2))
do.call(rbind, rows)`,
  gotchas: ["l[1] is still a list. l[[1]] is what's inside.", "sapply can return a list or a matrix when the results have different sizes. In programs, use vapply."],
  docs: [["Advanced R: functionals", "https://adv-r.hadley.nz/functionals.html"], ["purrr", "https://purrr.tidyverse.org/"]], see: ["r-control"] },
{ id: "r-text-dates", title: "Text & Dates", cat: "Basics", tags: ["paste", "sprintf", "gsub", "grepl", "strsplit", "substr", "regex", "Date", "format", "lubridate", "stringr", "nchar"],
  sum: "Text functions also work on whole vectors.",
  syn: [
    ["paste(a, b), paste0(a, b), paste(x, collapse = \", \")", "Join with a space; without; a whole vector into one text."],
    ["sprintf(\"%.2f V, %03d, %s\", v, n, s)", "Fill a template."],
    ["nchar(s), toupper(s), trimws(s), substr(s, 1, 3)", "Length; capitals; trim; part."],
    ["grepl(\"err\", s), sub(\"a\", \"b\", s), gsub(\"a\", \"b\", s)", "Contains; replace the first; replace all."],
    ["strsplit(\"a,b\", \",\")[[1]]", "Cut into pieces."],
    ["regmatches(s, regexpr(\"[0-9]+\", s))", "Take out the first number."],
    ["as.Date(\"2026-12-30\"), Sys.Date(), Sys.time()", "A date; today; now."],
    ["as.Date(\"30/12/2026\", \"%d/%m/%Y\")", "Read another layout."],
    ["format(d, \"%b %d, %Y\"), weekdays(d)", "Write it your way."],
    ["d + 7, seq(d, by = \"month\", length.out = 3)", "Date math."],
    ["as.numeric(difftime(b, a, units = \"days\"))", "Days between."],
  ],
  code: String.raw`files <- c("run_01.csv", "run_12.csv", "notes.txt")
grepl("\\.csv$", files)
as.integer(gsub("[^0-9]", "", files[1:2]))
sprintf("%-6s|%6.2f", c("a", "bb"), c(3.14159, 10))
paste(rev(strsplit("abc", "")[[1]]), collapse = "")

d <- as.Date("2026-12-30")
format(d, "%m/%d/%Y")
d + 3
seq(d, by = "month", length.out = 3)
as.numeric(as.Date("2027-01-15") - d)`,
  gotchas: ["In regular expressions, write each backslash twice: \"\\\\d\". Or use a raw string: r\"(\\d)\".", "%m is the month and %M the minutes.", "strsplit gives a list, even for one text. Add [[1]].", "Adding a month to the 30th can land in March: February has no 30th, so R counts on. Start from the 1st if that matters."],
  docs: [["R for Data Science: strings", "https://r4ds.hadley.nz/strings.html"], ["R for Data Science: dates", "https://r4ds.hadley.nz/datetimes.html"]], see: ["r-files"] },
{ id: "r-data-frames", title: "Data Frames", cat: "Tables", tags: ["table", "tibble", "subset", "merge", "aggregate", "rbind", "cbind", "head", "summary", "order", "column", "row"],
  sum: "A table: rows are observations, columns are variables. df[rows, columns].",
  syn: [
    ["df <- data.frame(id = 1:3, temp = c(20, 25, 22))", "Make one."],
    ["head(df), str(df), summary(df), nrow(df), names(df)", "First look."],
    ["df$temp, df[[\"temp\"]]", "One column."],
    ["df[1, ], df[df$temp > 21, ], df[, c(\"id\", \"temp\")]", "Rows and columns."],
    ["subset(df, temp > 21, select = id)", "The same, easier to read."],
    ["df$f <- df$temp * 9 / 5 + 32", "Add a column. NULL deletes it."],
    ["df[order(-df$temp), ]", "Sort, largest first."],
    ["merge(a, b, by = \"id\", all.x = TRUE)", "Join two tables, keeping every row of a."],
    ["aggregate(temp ~ room, df, mean)", "One answer per group."],
    ["rbind(a, b), cbind(a, b)", "Stack rows; put columns side by side."],
    ["complete.cases(df), na.omit(df)", "Rows with nothing missing."],
    ["colnames(df)[2] <- \"t\"", "Rename."],
  ],
  code: String.raw`df <- data.frame(room = c("lab", "hall", "lab", "hall"), temp = c(21, 18, 24, NA))
str(df)
df[df$temp > 20, ]
df[which(df$temp > 20), ]
aggregate(temp ~ room, df, mean)

price <- data.frame(room = c("lab", "attic"), cost = c(5, 9))
merge(df, price, by = "room", all.x = TRUE)
colMeans(df["temp"], na.rm = TRUE)`,
  gotchas: ["Don't forget the comma: df[df$temp > 20, ] keeps rows; without it you select columns.", "A missing value in the test gives a row full of NA. Wrap the test in which().", "df[, \"temp\"] gives a plain vector, not a table. Add drop = FALSE to keep the table."],
  docs: [["Advanced R: subsetting", "https://adv-r.hadley.nz/subsetting.html"], ["R for Data Science", "https://r4ds.hadley.nz/"]], see: ["r-dplyr", "r-files"] },
{ id: "r-dplyr", title: "dplyr & tidyr: Work with Tables", cat: "Tables", tags: ["tidyverse", "filter", "mutate", "group_by", "summarize", "left_join", "pivot_longer", "pivot_wider", "case_when", "count", "arrange", "select"],
  sum: "One word for each step, joined with a pipe. install.packages(\"tidyverse\") gets both, plus ggplot2.",
  syn: [
    ["library(dplyr)", "Load it in every session."],
    ["filter(df, temp > 20, room == \"lab\")", "Keep rows."],
    ["select(df, id, temp), select(df, -id)", "Keep or drop columns."],
    ["mutate(df, f = temp * 9 / 5 + 32)", "Add or change a column."],
    ["arrange(df, desc(temp))", "Sort."],
    ["summarize(df, m = mean(temp), n = n(), .by = room)", "One row per group."],
    ["count(df, room, sort = TRUE)", "Count rows per group."],
    ["slice_max(df, temp, n = 3), distinct(df, room)", "Top rows; different values."],
    ["case_when(t > 25 ~ \"hot\", t > 20 ~ \"ok\", .default = \"cold\")", "Several conditions, inside mutate."],
    ["left_join(a, b, join_by(id)), anti_join(a, b, join_by(id))", "Add columns from b; rows of a with no match."],
    ["pivot_longer(df, c(mon, tue), names_to = \"day\", values_to = \"t\")", "tidyr: columns into rows."],
    ["pivot_wider(df, names_from = day, values_from = t)", "tidyr: rows into columns."],
    ["mutate(df, across(where(is.numeric), round))", "Do it to many columns."],
  ],
  code: String.raw`suppressPackageStartupMessages({library(dplyr); library(tidyr)})

laps <- data.frame(driver = c("Ana", "Ben", "Ana", "Ben", "Cy"),
                   tire = c("soft", "soft", "hard", "hard", "soft"),
                   time = c(60.9, 61.8, 63.0, 63.9, 62.4))

laps |>
  mutate(kind = case_when(time < 61 ~ "fast", time < 63 ~ "ok", .default = "slow")) |>
  filter(kind != "slow") |>
  arrange(time)

laps |> summarize(best = min(time), n = n(), .by = driver)

laps |> pivot_wider(names_from = tire, values_from = time) |> as.data.frame()`,
  gotchas: ["If filter gives a strange error, dplyr isn't loaded, and R used its own, different filter().", "After group_by, the table stays grouped. Use .by instead, or add ungroup().", "A join on a key that repeats in both tables multiplies the rows."],
  docs: [["dplyr", "https://dplyr.tidyverse.org/"], ["tidyr", "https://tidyr.tidyverse.org/"], ["Cheat sheets (PDF)", "https://posit.co/resources/cheatsheets/"]], see: ["r-data-frames", "r-ggplot"] },
{ id: "r-files", title: "Read & Write Files", cat: "Tables", tags: ["csv", "excel", "readxl", "rds", "json", "spss", "haven", "read.csv", "write.csv", "readr", "setwd", "here", "sql"],
  sum: "CSV is built in. Other formats need a package.",
  syn: [
    ["df <- read.csv(\"data.csv\")", "Read."],
    ["write.csv(df, \"out.csv\", row.names = FALSE)", "Write, without a column of row numbers."],
    ["read.csv(\"d.csv\", na.strings = c(\"\", \"-99\"))", "Say what counts as missing."],
    ["read.delim(\"d.txt\"), read.csv2(\"d.csv\")", "Tabs; semicolons with decimal commas."],
    ["saveRDS(x, \"x.rds\"), x <- readRDS(\"x.rds\")", "Save any R object exactly."],
    ["readxl::read_excel(\"d.xlsx\", sheet = 2)", "Excel."],
    ["haven::read_sav(\"d.sav\")", "SPSS. read_dta for Stata."],
    ["jsonlite::fromJSON(\"d.json\")", "JSON."],
    ["readLines(\"log.txt\"), writeLines(x, \"out.txt\")", "Plain text, line by line."],
    ["getwd(), list.files(pattern = \"csv$\"), file.exists(f)", "Folder; files; test."],
    ["do.call(rbind, lapply(files, read.csv))", "Many files into one table."],
  ],
  code: String.raw`path <- tempfile(fileext = ".csv")
writeLines(c("day,temp", "Mon,18.5", "Tue,-99", "Wed,26.5"), path)

df <- read.csv(path, na.strings = "-99")
df
mean(df$temp, na.rm = TRUE)

write.csv(df, path, row.names = FALSE)
readLines(path)
unlink(path)`,
  gotchas: ["In a Windows path, use / or double the backslash.", "In RStudio, make a Project instead of using setwd(), so the script works on other computers too."],
  docs: [["R for Data Science: data import", "https://r4ds.hadley.nz/data-import.html"], ["haven: SPSS, Stata, SAS", "https://haven.tidyverse.org/"], ["readxl", "https://readxl.tidyverse.org/"]], see: ["r-data-frames"] },
{ id: "r-ggplot", title: "Charts: ggplot2 & Built-in", cat: "Results", tags: ["plot", "hist", "boxplot", "aes", "geom_point", "geom_line", "facet", "theme", "ggsave", "color", "bar", "scale", "histogram"],
  sum: "ggplot2: say which column goes where with aes(), then add layers with +.",
  syn: [
    ["ggplot(df, aes(x = time, y = temp)) + geom_point()", "Scatter."],
    ["geom_line(), geom_col(), geom_boxplot(), geom_histogram(bins = 20)", "Other kinds."],
    ["aes(color = room, shape = kind, fill = room)", "Color by a column."],
    ["geom_point(color = \"blue\", size = 3, alpha = 0.5)", "One fixed look: outside aes()."],
    ["geom_smooth(method = \"lm\")", "Straight-line fit."],
    ["facet_wrap(~ room)", "A small chart for each group."],
    ["labs(title = \"Temp\", x = \"Hour\", y = \"C\", color = NULL)", "Text."],
    ["scale_y_log10(), coord_cartesian(ylim = c(0, 30))", "Log axis; zoom."],
    ["theme_minimal(), theme(legend.position = \"bottom\")", "Look."],
    ["ggsave(\"plot.png\", width = 6, height = 4, dpi = 300)", "Save the last chart."],
    ["plot(x, y), hist(x), boxplot(y ~ group), barplot(table(x))", "Built in, no package."],
    ["png(\"p.png\"); plot(x); dev.off()", "Save a built-in chart."],
  ],
  code: String.raw`library(ggplot2)

p <- ggplot(mtcars, aes(x = wt, y = mpg, color = factor(cyl))) +
  geom_point(size = 2) +
  geom_smooth(method = "lm", formula = y ~ x, se = FALSE) +
  labs(title = "Heavier cars use more fuel", x = "Weight (1000 lb)", y = "Miles per gallon", color = "Cylinders") +
  theme_minimal()

file <- tempfile(fileext = ".png")
ggsave(file, p, width = 6, height = 4)
file.exists(file)
length(p$layers)`,
  gotchas: ["The + goes at the end of a line, not the start of the next.", "Color a chart by a number column and you get a gradient. Wrap it in factor() for separate colors.", "In a script or a loop, a ggplot only appears if you print() it.", "geom_bar() counts rows. Use geom_col() when you already have the heights."],
  docs: [["ggplot2", "https://ggplot2.tidyverse.org/"], ["ggplot2 book, free online", "https://ggplot2-book.org/"], ["R Graph Gallery", "https://r-graph-gallery.com/"]], see: ["r-dplyr"] },
{ id: "r-stats", title: "Statistical Tests & Models", cat: "Results", tags: ["t.test", "anova", "aov", "lm", "glm", "chisq.test", "cor", "regression", "wilcox", "shapiro", "p value", "predict", "confidence interval", "logistic"],
  sum: "y ~ x means y explained by x. Look at a chart before you trust a p-value.",
  syn: [
    ["t.test(y ~ group, data = df)", "Compare two averages."],
    ["t.test(before, after, paired = TRUE)", "Same people twice."],
    ["wilcox.test(y ~ group, data = df)", "Two groups, without assuming a normal shape."],
    ["summary(aov(y ~ group, data = df)), TukeyHSD(aov(...))", "Three or more groups; which ones differ."],
    ["kruskal.test(y ~ group, data = df)", "The same without a normal shape."],
    ["chisq.test(table(df$a, df$b)), fisher.test(...)", "Two category columns; small counts."],
    ["cor.test(df$x, df$y, method = \"spearman\")", "Do two numbers move together?"],
    ["m <- lm(y ~ x1 + x2, data = df); summary(m)", "Linear regression."],
    ["y ~ a * b, y ~ x + I(x^2), y ~ factor(g)", "Interaction; curve; categories."],
    ["glm(y ~ x, data = df, family = binomial)", "Yes-or-no result. poisson for counts."],
    ["confint(m), predict(m, newdata), residuals(m), plot(m)", "After the fit. plot(m) checks the assumptions."],
    ["shapiro.test(x), qqnorm(x); qqline(x)", "Is it normal?"],
    ["set.seed(1), rnorm(10), sample(x, 5)", "Repeatable random numbers."],
  ],
  code: String.raw`t <- t.test(extra ~ group, data = sleep)
round(c(t = unname(t$statistic), p = t$p.value), 3)
round(t$conf.int[1:2], 2)

m <- lm(mpg ~ wt + factor(cyl), data = mtcars)
round(coef(summary(m)), 3)
round(summary(m)$r.squared, 3)
predict(m, data.frame(wt = 3, cyl = 4), interval = "confidence") |> round(1)

round(chisq.test(table(mtcars$am, mtcars$vs))$p.value, 3)`,
  gotchas: [["p > 0.05 doesn't prove there's no difference. Report the confidence interval too.", "ASA statement on p-values", "https://doi.org/10.1080/00031305.2016.1154108"], ["Try twenty tests at 0.05 and expect about one false alarm. Correct with p.adjust().", "PeerJ: multiple comparisons", "https://doi.org/10.7717/peerj.10387"], ["t.test() already uses Welch's version, which doesn't assume equal variances. That's the recommended default.", "Delacre and others, 2017", "https://doi.org/10.5334/irsp.82"], "A category stored as numbers (1, 2, 3) is treated as an amount unless you wrap it in factor()."],
  docs: [["R: the stats package", "https://stat.ethz.ch/R-manual/R-devel/library/stats/html/00Index.html"], ["An Introduction to Statistical Learning, free book", "https://www.statlearning.com/"], ["meh.DataScience: which test", "https://mehtastable.github.io/mehDataScience/"]], see: ["r-ggplot"] },
{ id: "r-packages", title: "Packages, Scripts & RStudio", cat: "Tools", tags: ["install.packages", "library", "renv", "rscript", "shortcuts", "quarto", "rmarkdown", "cran", "update", "command line"], lang: "r",
  sum: "Install once, load every time.",
  syn: [
    ["install.packages(\"dplyr\")", "Once per computer."],
    ["library(dplyr)", "In every script."],
    ["dplyr::filter(df, x > 1)", "Use one function without loading the package."],
    ["update.packages(ask = FALSE)", "Update them all."],
    ["renv::init(), renv::snapshot(), renv::restore()", "Lock a project's package versions."],
    ["sessionInfo()", "Versions of everything. Include it when you ask for help."],
    ["commandArgs(trailingOnly = TRUE)", "Inputs from the command line: Rscript run.R data.csv"],
    ["system.time(f(x))", "How long it takes."],
    ["browser(), traceback()", "Pause here; what led to the error."],
    ["Alt+- | Option+-", "RStudio: type <-."],
    ["Ctrl+Shift+M | Cmd+Shift+M", "RStudio: type the pipe."],
    ["Ctrl+Enter | Cmd+Enter", "RStudio: run this line."],
    ["Ctrl+Shift+F10 | Cmd+Shift+0", "RStudio: restart R with nothing loaded."],
    ["Ctrl+Shift+C | Cmd+Shift+C", "RStudio: comment or uncomment."],
  ],
  gotchas: ["Restart R and run the script from the top before you share it. Leftover variables hide mistakes.", "Never put install.packages() in a script you share. It changes other people's computers.", "Quarto (.qmd) mixes text, code and results into a report. It's the newer R Markdown."],
  docs: [["CRAN packages", "https://cran.r-project.org/web/packages/"], ["RStudio user guide", "https://docs.posit.co/ide/user/"], ["Quarto", "https://quarto.org/"], ["renv", "https://rstudio.github.io/renv/"]] });

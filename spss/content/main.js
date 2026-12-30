{
const STUDY = String.raw`DATA LIST FREE / id group score hours.
BEGIN DATA
1 1 62 3   2 1 70 5   3 1 65 4   4 1 58 2   5 1 73 6
6 2 75 5   7 2 82 7   8 2 78 6   9 2 71 4  10 2 85 8
END DATA.
VARIABLE LABELS score 'Test score' hours 'Hours studied'.
VALUE LABELS group 1 'Control' 2 'Course'.
FORMATS id group hours (F2.0) score (F4.1).`;
ENTRIES.push(
{ id: "spss-which", title: "Which Test Do I Need?", cat: "Choose", plain: true, tags: ["decide", "t test", "anova", "chi-square", "correlation", "regression", "nonparametric", "normal", "ordinal", "scale", "nominal"],
  sum: "Ask what you're measuring and how many groups you have. The right column says where to click. UCLA's guide, linked below, works through an example of nearly every row.",
  syn: [
    ["One group against a known value", "Analyze > Compare Means > One-Sample T Test"],
    ["Two separate groups, a number", "Analyze > Compare Means > Independent-Samples T Test"],
    ["The same people twice", "Analyze > Compare Means > Paired-Samples T Test"],
    ["Three or more groups", "Analyze > Compare Means > One-Way ANOVA"],
    ["Two or more grouping variables", "Analyze > General Linear Model > Univariate"],
    ["The same people three or more times", "Analyze > General Linear Model > Repeated Measures"],
    ["Groups, but ranks or very uneven data", "Analyze > Nonparametric Tests"],
    ["Two categories", "Analyze > Descriptive Statistics > Crosstabs, then Statistics: Chi-square"],
    ["Two numbers", "Analyze > Correlate > Bivariate"],
    ["Predict a number", "Analyze > Regression > Linear"],
    ["Predict yes or no", "Analyze > Regression > Binary Logistic"],
    ["Is it normal?", "Analyze > Descriptive Statistics > Explore, then Plots: Normality plots with tests"],
  ],
  gotchas: ["Every dialog has a Paste button. It writes the syntax for you instead of running it. Use it every time, and you have a record of what you did.", "Set Measure in Variable View (Scale, Ordinal, Nominal). Some menus hide variables with the wrong one.", ["A p-value doesn't measure how big a difference is. With a large sample, tiny ones are significant, so report the effect size too.", "ASA statement on p-values", "https://doi.org/10.1080/00031305.2016.1154108"]],
  docs: [["UCLA: which statistical test in SPSS", "https://stats.oarc.ucla.edu/spss/whatstat/what-statistical-analysis-should-i-usestatistical-analyses-using-spss/"], ["IBM SPSS documentation", "https://www.ibm.com/docs/en/spss-statistics"]], see: ["spss-compare", "spss-tables", "spss-regression"] },
{ id: "spss-data", title: "Open & Save Data", cat: "Prepare data", tags: ["get file", "get data", "csv", "excel", "import", "data list", "save outfile", "sav", "export", "dataset"],
  sum: "Every command ends with a period. Capitals don't matter.",
  syn: [
    ["GET FILE='C:\\data\\study.sav'.", "Open an SPSS file."],
    ["GET DATA /TYPE=XLSX /FILE='d.xlsx' /SHEET=NAME 'Sheet1' /READNAMES=ON.", "Excel."],
    ["GET DATA /TYPE=TXT /FILE='d.csv' /DELIMITERS=',' /FIRSTCASE=2 /VARIABLES=id F4.0 name A20 score F5.1.", "CSV. F is a number, A is text."],
    ["DATA LIST FREE / id score. BEGIN DATA ... END DATA.", "Type data into the syntax."],
    ["SAVE OUTFILE='clean.sav' /DROP=name.", "Save, without some variables. Or /KEEP=."],
    ["SAVE TRANSLATE OUTFILE='out.csv' /TYPE=CSV /FIELDNAMES /REPLACE.", "Write a CSV."],
    ["CD 'C:\\data'.", "Work in this folder."],
    ["DATASET NAME study. DATASET ACTIVATE study.", "Several files open at once."],
    ["LIST id score /CASES=FROM 1 TO 10.", "Print some rows."],
    ["DISPLAY DICTIONARY.", "All variables, labels and codes."],
  ],
  code: STUDY + String.raw`
LIST /CASES=FROM 1 TO 4.
DISPLAY LABELS.`,
  gotchas: ["No period at the end, and SPSS reads the next command as part of this one.", "Never save over your raw data. Keep the original, and save the cleaned file under a new name.", "PSPP reads Excel and CSV files with slightly different commands. Import once with the menu and choose Paste."],
  docs: [["GET DATA", "https://www.ibm.com/docs/en/spss-statistics/32.0.0?topic=reference-get-data"], ["PSPP manual", "https://www.gnu.org/software/pspp/manual/html_node/index.html"]], see: ["spss-labels"] },
{ id: "spss-labels", title: "Labels & Missing Values", cat: "Prepare data", tags: ["variable labels", "value labels", "missing values", "variable level", "rename", "formats", "codebook", "variable view"],
  sum: "Tell SPSS what the numbers mean, so the output is readable.",
  syn: [
    ["VARIABLE LABELS q1 'I like stats' q2 'I like R'.", "Long names."],
    ["VALUE LABELS sex 1 'Female' 2 'Male' /q1 TO q5 1 'Disagree' 5 'Agree'.", "What each code means."],
    ["ADD VALUE LABELS q1 3 'Neutral'.", "Add one, and keep the others."],
    ["MISSING VALUES age (999) q1 TO q5 (8, 9).", "Codes that mean no answer."],
    ["VARIABLE LEVEL score (SCALE) q1 (ORDINAL) sex (NOMINAL).", "Kind of measurement."],
    ["FORMATS score (F5.1).", "Shown 5 wide, with 1 decimal."],
    ["RENAME VARIABLES (v1 = age) (v2 = sex).", "New names."],
    ["CODEBOOK age sex q1.", "Summary of every variable (not in PSPP)."],
  ],
  code: String.raw`DATA LIST FREE / age q1.
BEGIN DATA
21 4  34 2  999 5  28 9  45 4
END DATA.
VARIABLE LABELS q1 'I like statistics'.
VALUE LABELS q1 2 'Disagree' 4 'Agree' 5 'Strongly agree' 9 'No answer'.
MISSING VALUES age (999) q1 (9).
FORMATS age q1 (F3.0).
DESCRIPTIVES age.
FREQUENCIES q1.`,
  gotchas: ["Forget MISSING VALUES and an age of 999 ends up in your average.", "VALUE LABELS replaces all the labels of a variable. Use ADD VALUE LABELS to add to them.", "Percent includes missing answers. Valid Percent doesn't, and is usually the one to report."],
  docs: [["VALUE LABELS", "https://www.ibm.com/docs/en/spss-statistics/32.0.0?topic=reference-value-labels"], ["MISSING VALUES", "https://www.ibm.com/docs/en/spss-statistics/32.0.0?topic=reference-missing-values"]], see: ["spss-transform"] },
{ id: "spss-transform", title: "Compute & Recode", cat: "Prepare data", tags: ["compute", "recode", "if", "do repeat", "count", "rank", "new variable", "reverse score", "group", "bin", "string", "date"],
  sum: "Make new variables. Recode into a new one, so the original stays safe.",
  syn: [
    ["COMPUTE bmi = kg / m**2.", "New variable from a formula."],
    ["COMPUTE total = SUM(q1 TO q5).", "Skips missing answers. q1 + q2 doesn't."],
    ["COMPUTE avg = MEAN.4(q1 TO q5).", "Only if at least 4 were answered."],
    ["RECODE age (18 THRU 29 = 1) (30 THRU HI = 2) (ELSE = SYSMIS) INTO agegrp.", "Make groups."],
    ["RECODE q2 (1=5) (2=4) (3=3) (4=2) (5=1) INTO q2r.", "Turn a question around. Or COMPUTE q2r = 6 - q2."],
    ["IF (age < 18 AND sex = 1) girl = 1.", "Only for some cases."],
    ["DO IF x > 0. ... ELSE. ... END IF.", "Several commands for some cases."],
    ["DO REPEAT v = q1 TO q5. ... END REPEAT.", "The same for many variables."],
    ["COUNT yes = q1 TO q5 (1).", "How many of them are 1."],
    ["RANK VARIABLES=score /NTILES(4).", "Four equal groups."],
    ["STRING name (A20).", "Make a text variable first, then COMPUTE it."],
    ["EXECUTE.", "Do it now. Any analysis also does it."],
  ],
  code: String.raw`DATA LIST FREE / age q1 q2 q3.
BEGIN DATA
19 4 2 5
35 3 3 .
52 5 1 4
END DATA.
RECODE age (LO THRU 29 = 1) (30 THRU 49 = 2) (50 THRU HI = 3) INTO agegrp.
COMPUTE q2r = 6 - q2.
COMPUTE avg = MEAN.2(q1, q2r, q3).
COMPUTE plain = (q1 + q2r + q3) / 3.
FORMATS age q1 q2 q3 agegrp q2r (F2.0) avg plain (F4.2).
LIST.`,
  gotchas: ["LO THRU also catches missing codes that you haven't declared, such as -9.", "New variables have no labels. Add VALUE LABELS right away.", "q1 TO q5 means every variable between them in the file, in file order."],
  docs: [["RECODE", "https://www.ibm.com/docs/en/spss-statistics/32.0.0?topic=reference-recode"], ["COMPUTE", "https://www.ibm.com/docs/en/spss-statistics/32.0.0?topic=reference-compute"]], see: ["spss-select"] },
{ id: "spss-select", title: "Select, Split, Merge & Reshape", cat: "Prepare data", tags: ["select if", "filter", "temporary", "split file", "sort cases", "match files", "add files", "aggregate", "varstocases", "casestovars", "wide", "long", "join"],
  sum: "Work with some of the cases, or combine files.",
  syn: [
    ["SELECT IF (age >= 18).", "Deletes the others from the open data."],
    ["TEMPORARY. SELECT IF (sex = 1).", "Only for the next analysis."],
    ["COMPUTE f = (age >= 18). FILTER BY f. ... FILTER OFF.", "Ignore cases without deleting them."],
    ["SORT CASES BY group (A) score (D).", "A is up, D is down."],
    ["SPLIT FILE BY group. ... SPLIT FILE OFF.", "Repeat every analysis for each group. Sort first."],
    ["ADD FILES /FILE=* /FILE='more.sav'.", "More cases, below each other. * is the open data."],
    ["MATCH FILES /FILE=* /TABLE='class.sav' /BY classid.", "More variables. Both files sorted by the key."],
    ["AGGREGATE /OUTFILE=* MODE=ADDVARIABLES /BREAK=group /avg = MEAN(score).", "Add each group's average to its cases."],
    ["VARSTOCASES /MAKE score FROM t1 t2 t3 /INDEX=time.", "Wide to long: one row per measurement (not in PSPP)."],
    ["CASESTOVARS /ID=id /INDEX=time.", "Long to wide (not in PSPP)."],
    ["WEIGHT BY n. WEIGHT OFF.", "Each row counts n times."],
  ],
  code: STUDY + String.raw`
TEMPORARY.
SELECT IF (hours >= 6).
LIST id score hours.

AGGREGATE /OUTFILE=* MODE=ADDVARIABLES /BREAK=group /groupavg = MEAN(score).
SORT CASES BY score (D).
FORMATS groupavg (F5.1).
LIST /CASES=FROM 1 TO 3.`,
  gotchas: ["SELECT IF is permanent once you save. Use TEMPORARY or FILTER to be safe.", "Forgetting SPLIT FILE OFF or FILTER OFF makes every later result wrong. Look at the bottom right of the window: it says Filter On or Split.", "MATCH FILES gives wrong matches or an error when a file isn't sorted by the key."],
  docs: [["MATCH FILES", "https://www.ibm.com/docs/en/spss-statistics/32.0.0?topic=reference-match-files"], ["VARSTOCASES", "https://www.ibm.com/docs/en/spss-statistics/32.0.0?topic=reference-varstocases"]], see: ["spss-transform"] },
{ id: "spss-describe", title: "Describe Your Data", cat: "Analyze", tags: ["frequencies", "descriptives", "examine", "means", "histogram", "mean", "median", "standard deviation", "explore", "outlier", "normality"],
  sum: "Always do this first. It shows typing mistakes and strange values.",
  syn: [
    ["FREQUENCIES q1 q2.", "Counts and percents. For categories."],
    ["FREQUENCIES score /FORMAT=NOTABLE /STATISTICS=MEAN MEDIAN STDDEV /HISTOGRAM=NORMAL.", "For a number: no long table, with a chart."],
    ["DESCRIPTIVES score hours /STATISTICS=MEAN STDDEV MIN MAX.", "One line per variable."],
    ["DESCRIPTIVES score /SAVE.", "Also makes Zscore: distance from the average in standard deviations."],
    ["MEANS TABLES=score BY group /CELLS=MEAN COUNT STDDEV.", "Averages per group."],
    ["EXAMINE score BY group /PLOT=BOXPLOT NPPLOT.", "Explore: boxplots, outliers and normality tests."],
  ],
  code: STUDY + String.raw`
DESCRIPTIVES score hours.
MEANS TABLES=score BY group.`,
  gotchas: ["An average of categories (1 = red, 2 = blue) means nothing. Use FREQUENCIES.", ["In the normality test, Sig. under .05 means not normal. Large samples fail it for tiny, harmless differences and small ones often pass anyway, so look at the Q-Q plot too.", "Ghasemi and Zahediasl, 2012", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3693611"]],
  docs: [["FREQUENCIES", "https://www.ibm.com/docs/en/spss-statistics/32.0.0?topic=reference-frequencies"], ["EXAMINE", "https://www.ibm.com/docs/en/spss-statistics/32.0.0?topic=reference-examine"]], see: ["spss-compare"] },
{ id: "spss-compare", title: "Compare Two Groups: t Tests", cat: "Analyze", tags: ["t-test", "independent", "paired", "levene", "mann-whitney", "wilcoxon", "npar tests", "effect size", "cohen", "one-sample", "p value"],
  sum: "Are two averages different, beyond chance?",
  syn: [
    ["T-TEST GROUPS=group(1 2) /VARIABLES=score.", "Two separate groups."],
    ["T-TEST PAIRS=before WITH after (PAIRED).", "The same people twice."],
    ["T-TEST /TESTVAL=70 /VARIABLES=score.", "Against a fixed value."],
    ["NPAR TESTS /M-W=score BY group(1 2).", "Mann-Whitney: no normal shape needed."],
    ["NPAR TESTS /WILCOXON=before WITH after (PAIRED).", "The same people, no normal shape needed."],
  ],
  code: STUDY + String.raw`
T-TEST GROUPS=group(1 2) /VARIABLES=score.`,
  gotchas: [["Use the row Equal variances not assumed (Welch's t test). Older guides choose the row by Levene's test, but always using Welch's is more reliable. If your instructor wants Levene's: Sig. under .05 means use this row.", "Delacre and others, 2017", "https://doi.org/10.5334/irsp.82"], ["Sig. .000 means less than .001. Write p < .001.", "APA statistics guide (PDF)", "https://apastyle.apa.org/instructional-aids/numbers-statistics-guide.pdf"], ["Report it like this: t(8) = -3.44, p = .009, with both averages and standard deviations. In the other row, the number in brackets isn't whole: t(7.94).", "APA statistics guide (PDF)", "https://apastyle.apa.org/instructional-aids/numbers-statistics-guide.pdf"]],
  docs: [["T-TEST", "https://www.ibm.com/docs/en/spss-statistics/32.0.0?topic=reference-t-test"], ["UCLA: t test output explained", "https://stats.oarc.ucla.edu/spss/output/t-test/"]], see: ["spss-anova", "spss-which"] },
{ id: "spss-anova", title: "Three or More Groups: ANOVA", cat: "Analyze", tags: ["oneway", "unianova", "glm", "post hoc", "tukey", "bonferroni", "games-howell", "kruskal-wallis", "interaction", "repeated measures", "ancova", "f test"],
  sum: "ANOVA says whether any group differs. The post hoc test says which.",
  syn: [
    ["ONEWAY score BY group /STATISTICS=DESCRIPTIVES HOMOGENEITY /POSTHOC=TUKEY.", "One grouping variable."],
    ["/POSTHOC=GH", "Games-Howell: when the groups' spreads differ."],
    ["UNIANOVA score BY group sex /PRINT=ETASQ DESCRIPTIVE.", "Two grouping variables and their interaction, with effect size. In PSPP: GLM."],
    ["UNIANOVA score BY group WITH age.", "Take age into account (ANCOVA)."],
    ["GLM t1 t2 t3 /WSFACTOR=time 3.", "The same people three times."],
    ["NPAR TESTS /K-W=score BY group(1 3).", "Kruskal-Wallis: no normal shape needed."],
  ],
  code: String.raw`DATA LIST FREE / tire time.
BEGIN DATA
1 60.9  1 61.4  1 61.1  1 60.7
2 61.9  2 62.3  2 61.8  2 62.1
3 62.0  3 62.4  3 61.7  3 62.6
END DATA.
VALUE LABELS tire 1 'Soft' 2 'Medium' 3 'Hard'.
FORMATS tire (F1.0) time (F5.1).
ONEWAY time BY tire /STATISTICS=DESCRIPTIVES /POSTHOC=TUKEY.`,
  gotchas: [["Don't run a t test for every pair instead. Every extra test raises the chance that one looks significant by luck.", "PeerJ: multiple comparisons", "https://doi.org/10.7717/peerj.10387"], "If the interaction is significant, the effect of one variable depends on the other. Look at that before the main effects."],
  docs: [["ONEWAY", "https://www.ibm.com/docs/en/spss-statistics/32.0.0?topic=reference-oneway"], ["UCLA: ANOVA examples in SPSS", "https://stats.oarc.ucla.edu/spss/whatstat/what-statistical-analysis-should-i-usestatistical-analyses-using-spss/"]], see: ["spss-compare"] },
{ id: "spss-tables", title: "Two Categories: Crosstabs & Chi-Square", cat: "Analyze", tags: ["crosstabs", "chisq", "fisher", "phi", "cramer", "expected", "percent", "contingency", "relationship"],
  sum: "Is one category related to another?",
  syn: [
    ["CROSSTABS group BY passed.", "Counts."],
    ["/CELLS=COUNT ROW EXPECTED", "Also row percents and expected counts."],
    ["/STATISTICS=CHISQ PHI", "The test and its strength."],
    ["WEIGHT BY n.", "Before CROSSTABS, when each row is already a count."],
    ["NPAR TESTS /CHISQUARE=color /EXPECTED=EQUAL.", "One category: are all choices equally common?"],
  ],
  code: String.raw`DATA LIST FREE / group passed n.
BEGIN DATA
1 0 18  1 1 22
2 0 8   2 1 32
END DATA.
VALUE LABELS group 1 'Control' 2 'Course' /passed 0 'Failed' 1 'Passed'.
WEIGHT BY n.
CROSSTABS group BY passed /CELLS=COUNT ROW /STATISTICS=CHISQ PHI.`,
  gotchas: [["Below the table, SPSS says how many cells have an expected count under 5. If that's more than 20%, use Fisher's exact test.", "Penn State: Fisher's exact test", "https://online.stat.psu.edu/stat504/Lesson04.html#fishers-exact-test"], ["For a table bigger than 2 × 2, SPSS needs its Exact Tests add-on for Fisher's test.", "UCLA: Fisher's exact test", "https://stats.oarc.ucla.edu/spss/whatstat/what-statistical-analysis-should-i-usestatistical-analyses-using-spss/"], "Put the cause in the rows and use row percents. Then compare down the columns.", "WEIGHT BY stays on until you run WEIGHT OFF."],
  docs: [["CROSSTABS", "https://www.ibm.com/docs/en/spss-statistics/32.0.0?topic=reference-crosstabs"], ["UCLA: chi-square and Fisher examples", "https://stats.oarc.ucla.edu/spss/whatstat/what-statistical-analysis-should-i-usestatistical-analyses-using-spss/"], ["Penn State: when to use Fisher's test", "https://online.stat.psu.edu/stat504/Lesson04.html#fishers-exact-test"]], see: ["spss-which"] },
{ id: "spss-regression", title: "Correlation & Regression", cat: "Analyze", tags: ["correlations", "pearson", "spearman", "linear", "logistic", "r square", "beta", "odds ratio", "dummy", "vif", "predict", "residuals", "nonpar corr"],
  sum: "How strongly do numbers go together, and can one predict the other?",
  syn: [
    ["CORRELATIONS /VARIABLES=score hours.", "Pearson."],
    ["NONPAR CORR /VARIABLES=score q1 /PRINT=SPEARMAN.", "Spearman, for ranks and ratings (not in PSPP)."],
    ["REGRESSION /DEPENDENT=score /METHOD=ENTER hours age.", "Linear."],
    ["/STATISTICS=COEFF R ANOVA CI(95) TOL", "Confidence intervals; TOL shows overlap between predictors."],
    ["/RESIDUALS=HISTOGRAM(ZRESID) /SCATTERPLOT=(*ZRESID, *ZPRED)", "Check the assumptions."],
    ["/SAVE=PRED RESID", "Keep the predictions."],
    ["LOGISTIC REGRESSION VARIABLES passed WITH hours /PRINT=CI(95).", "Yes or no. Exp(B) is the odds ratio."],
    ["/CATEGORICAL=group", "In LOGISTIC REGRESSION: group is a category."],
  ],
  code: STUDY + String.raw`
CORRELATIONS /VARIABLES=score hours.
REGRESSION /VARIABLES=hours /DEPENDENT=score /METHOD=ENTER /STATISTICS=COEFF R ANOVA.`,
  gotchas: ["B is in real units: one more hour, this many more points. Beta is standardized, for comparing predictors.", "REGRESSION treats a category like 1, 2, 3 as an amount. Make 0/1 variables, or use UNIANOVA with BY.", "Draw a scatterplot first. One odd point can make or break a correlation.", "Correlation doesn't show which one causes the other."],
  docs: [["REGRESSION", "https://www.ibm.com/docs/en/spss-statistics/32.0.0?topic=reference-regression"], ["UCLA: regression output explained", "https://stats.oarc.ucla.edu/spss/output/regression-analysis/"], ["LOGISTIC REGRESSION", "https://www.ibm.com/docs/en/spss-statistics/32.0.0?topic=reference-logistic-regression"]], see: ["spss-describe"] },
{ id: "spss-scales", title: "Survey Scales: Alpha & Factor Analysis", cat: "Analyze", tags: ["reliability", "cronbach", "alpha", "factor", "likert", "questionnaire", "kmo", "rotation", "varimax", "eigenvalue", "item"],
  sum: "Check that several questions measure the same thing before you average them.",
  syn: [
    ["RELIABILITY /VARIABLES=q1 q2r q3 q4 /MODEL=ALPHA /SUMMARY=TOTAL.", "Cronbach's alpha, and what happens without each question."],
    ["FACTOR /VARIABLES=q1 TO q12 /EXTRACTION=PAF /ROTATION=OBLIMIN /PRINT=KMO EXTRACTION ROTATION.", "Which questions belong together."],
    ["/PLOT=EIGEN", "Scree plot: helps you choose how many factors."],
    ["/FORMAT=SORT BLANK(.30)", "Sort, and hide small loadings."],
    ["COMPUTE interest = MEAN.3(q1, q2r, q3, q4).", "Then make the score."],
  ],
  code: String.raw`DATA LIST FREE / q1 q2 q3 q4.
BEGIN DATA
4 2 5 4   2 4 2 1   5 1 4 5   3 3 3 3   4 2 4 5   1 5 2 2   5 2 5 4   2 3 1 2
END DATA.
COMPUTE q2r = 6 - q2.
RELIABILITY /VARIABLES=q1 q2r q3 q4 /MODEL=ALPHA /SUMMARY=TOTAL.`,
  gotchas: ["A negative or very low alpha usually means you forgot to turn a question around.", [".70 or higher is usually called acceptable, but it's a convention, not a law.", "UCLA: Cronbach's alpha", "https://stats.oarc.ucla.edu/spss/faq/what-does-cronbachs-alpha-mean/"], ["Adding questions raises alpha even if they're no better. Above about .90, some may just repeat each other.", "Tavakol and Dennick, 2011", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4205511"]],
  docs: [["RELIABILITY", "https://www.ibm.com/docs/en/spss-statistics/32.0.0?topic=reference-reliability"], ["UCLA: Cronbach's alpha", "https://stats.oarc.ucla.edu/spss/faq/what-does-cronbachs-alpha-mean/"]], see: ["spss-transform"] },
{ id: "spss-syntax", title: "Syntax Window, Charts & Output", cat: "Tools", tags: ["run", "paste", "comment", "graph", "ggraph", "export", "output", "shortcut", "python", "r", "macro", "journal", "pspp", "production"],
  sum: "Syntax is your record of what you did. File > New > Syntax opens a window for it.",
  syn: [
    ["Ctrl+R | Cmd+R", "Run the selected commands, or the one at the cursor."],
    ["Run > All", "Run everything."],
    ["* This is a comment.", "Ends at the period."],
    ["/* note */", "Comment inside a command."],
    ["GRAPH /HISTOGRAM=score.", "Quick charts. Also /BAR, /SCATTERPLOT=hours WITH score."],
    ["Graphs > Chart Builder", "Build a chart by dragging, then Paste."],
    ["OUTPUT EXPORT /PDF DOCUMENTFILE='results.pdf'.", "Save the output. Also /DOCX and /XLSX."],
    ["OMS", "Send tables from the output to a data file."],
    ["DEFINE !vars () q1 q2 q3 !ENDDEFINE.", "Macro: a short name for a long list."],
    ["BEGIN PROGRAM PYTHON3. ... END PROGRAM.", "Run Python inside SPSS. BEGIN PROGRAM R for R."],
    ["pspp study.sps -o results.pdf", "Run a syntax file with PSPP in a terminal."],
  ],
  gotchas: ["A comment with a period in the middle ends there, and the rest runs as a command.", "Start your file with GET FILE and run it from the top before you hand in results.", "To move a table to Word: right-click, Copy Special, Rich Text."],
  docs: [["Command syntax reference", "https://www.ibm.com/docs/en/spss-statistics"], ["GNU PSPP", "https://www.gnu.org/software/pspp/"], ["R: read SPSS files with haven", "https://haven.tidyverse.org/reference/read_spss.html"]], see: ["spss-data"] });
}

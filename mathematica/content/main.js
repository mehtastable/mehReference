ENTRIES.push(
{ id: "wl-basics", title: "Notebook, Names & Numbers", cat: "Basics", tags: ["shift enter", "N", "exact", "clear", "percent", "help", "shortcuts", "abort", "wolfram alpha", "simplify", "quit kernel", "greek"],
  sum: "Functions take [ ], lists { }, positions [[ ]]. Round brackets only group math.",
  syn: [
    ["Shift+Enter", "Run the cell."],
    ["Alt+. | Cmd+.", "Stop a calculation."],
    ["x = 5, x =.  or  Clear[x]", "Store; forget."],
    ["f[x], {1, 2}, list[[1]], (a + b) c", "Call; list; item; grouping."],
    ["N[expr], N[expr, 30]", "As a decimal; with 30 digits."],
    ["1/3, 0.333, 1.*^-6", "Exact; decimal; 10^-6."],
    ["Pi, E, I, Infinity, Degree", "Constants. Sin[30 Degree]."],
    ["Sqrt[x], Exp[x], Log[x], Log10[x], Abs[x]", "Log is natural."],
    ["Mod[7, 2], Quotient[7, 2], Round[x], Floor[x]", "Remainder; whole part; rounding."],
    ["%, %%", "Last result; the one before."],
    ["expr;", "Don't show the result."],
    ["?Solve, ?*Plot*", "Help; names that contain Plot."],
    ["Quit[]", "Start over: forgets every variable."],
  ],
  code: String.raw`Print[1/3 + 1/4 // InputForm]
Print[N[1/3 + 1/4]]
Print[N[Sqrt[2], 30]]
Print[Sin[30 Degree] // InputForm]
Print[FactorInteger[360]]
Print[PrimeQ[97], " ", Prime[100], " ", GCD[12, 18]]
Print[2^200]`,
  gotchas: ["Strange answers usually come from an old value. Run ClearAll[\"Global`*\"] or Quit[] and run the notebook from the top.", "In \" x y \" the space means times, but xy is one name.", "One decimal number makes the whole answer a decimal: Solve[x^2 == 2., x]."],
  docs: [["Keyboard shortcuts", "https://reference.wolfram.com/language/tutorial/KeyboardShortcutListing.html"], ["Fast introduction for programmers", "https://www.wolfram.com/language/fast-introduction-for-programmers/en/"]], see: ["wl-algebra"] },
{ id: "wl-lists", title: "Lists", cat: "Basics", tags: ["table", "range", "part", "select", "append", "sort", "total", "flatten", "partition", "transpose", "matrix", "take", "drop", "join", "max", "accumulate"],
  sum: "Everything counts from 1. Math works on every item.",
  syn: [
    ["{1, 2, 3}, Range[5], Range[0, 1, 0.25]", "Make one."],
    ["Table[i^2, {i, 5}], Table[i j, {i, 2}, {j, 3}]", "From a formula; as a matrix."],
    ["x[[1]], x[[-1]], x[[2 ;; 4]], m[[All, 2]]", "Item; last; part; column."],
    ["First[x], Last[x], Rest[x], Take[x, 3], Drop[x, 2]", "Parts by name."],
    ["Length[x], Total[x], Mean[x], Max[x], Min[x]", "Summaries."],
    ["Append[x, 4], Prepend[x, 0], Join[x, y]", "New, longer list."],
    ["AppendTo[x, 4], x[[2]] = 9", "Change x itself."],
    ["Sort[x], Sort[x, Greater], SortBy[x, Last], Reverse[x]", "Order."],
    ["Select[x, # > 3 &], Position[x, 3], MemberQ[x, 3]", "Keep some; where; is it there."],
    ["DeleteDuplicates[x], Union[x], Tally[x]", "Unique; unique and sorted; counts."],
    ["Flatten[x], Partition[x, 2], Transpose[m]", "Undo nesting; cut up; flip."],
    ["Accumulate[x], Differences[x]", "Running total; steps."],
  ],
  code: String.raw`x = {5, 3, 9, 3};
Print[x[[2 ;; 3]], " ", x[[-1]]]
Print[Sort[x, Greater]]
Print[Tally[x]]
Print[Accumulate[x]]
Print[x^2 + 1]
Print[Select[Range[20], PrimeQ]]

m = Table[10 i + j, {i, 2}, {j, 3}];
Print[m]
Print[m[[All, 2]], " ", Transpose[m]]
Print[Total[m], " ", Total /@ m]`,
  gotchas: ["Sort[x] gives a new list and leaves x alone. Write x = Sort[x] to keep it.", "AppendTo in a long loop is slow. Use Table, or Sow and Reap."],
  docs: [["Lists", "https://reference.wolfram.com/language/tutorial/Lists.html"], ["List manipulation", "https://reference.wolfram.com/language/guide/ListManipulation.html"]], see: ["wl-functions", "wl-data"] },
{ id: "wl-functions", title: "Functions", cat: "Basics", tags: ["define", "map", "apply", "pure function", "ampersand", "slot", "module", "block", "with", "fold", "nest", "postfix", "prefix", "memoize", "options"],
  sum: "f[x_] := ... defines. The underscore means anything can go there.",
  syn: [
    ["f[x_] := x^2", "Define. := waits until you call it."],
    ["f[x_, n_: 2] := x^n", "With a default."],
    ["f[0] = 1; f[n_] := n f[n - 1]", "A special case first."],
    ["Module[{a = 1}, ...]", "Private variables. The last value is the result."],
    ["#^2 &, #1 + #2 &", "Function without a name; two inputs."],
    ["f /@ list  or  Map[f, list]", "On every item."],
    ["f @@ list  or  Apply[f, list]", "The items become the inputs: Plus @@ {1, 2}."],
    ["f @ x, x // f, f @* g", "Other ways to call; one after the other."],
    ["MapThread[f, {a, b}], MapIndexed[f, x]", "Two lists together; with positions."],
    ["Fold[f, start, list], Nest[f, x, 3], NestList[f, x, 3]", "Carry a result along; repeat; keep each step."],
    ["FixedPoint[f, x]", "Repeat until it stops changing."],
    ["fib[n_] := fib[n] = fib[n - 1] + fib[n - 2]", "Remember results."],
  ],
  code: String.raw`f[x_, n_: 2] := x^n
Print[f[3], " ", f[3, 4]]
Print[f /@ {1, 2, 3}]
Print[Max @@ {4, 9, 2}]
Print[(# + 1 &) /@ {1, 2}, " ", {3, 4} // Total]
Print[NestList[# / 2 &, 40, 3]]
Print[Fold[#1 + 1/#2 &, 1, {2, 3}] // InputForm]

fib[1] = fib[2] = 1;
fib[n_] := fib[n] = fib[n - 1] + fib[n - 2]
Print[fib[80]]

stats[x_] := Module[{m = Mean[x]}, {m, Max[x] - m}]
Print[stats[{1, 2, 6}]]`,
  gotchas: ["With = instead of :=, the right side is calculated now, with whatever values are around.", "The & ends a function without a name, and it reaches far to the left. Put it in brackets when in doubt.", "Old definitions stay. ClearAll[f] before you define it differently."],
  docs: [["Defining functions", "https://reference.wolfram.com/language/tutorial/DefiningFunctions.html"], ["Functional programming", "https://reference.wolfram.com/language/guide/FunctionalProgramming.html"]], see: ["wl-patterns", "wl-control"] },
{ id: "wl-patterns", title: "Rules & Patterns", cat: "Basics", tags: ["replace", "slash dot", "cases", "arrow", "condition", "matchq", "blank", "count", "deletecases", "integer"],
  sum: "x -> 3 is a rule. /. uses it. Patterns with _ match by shape.",
  syn: [
    ["expr /. x -> 3", "Put 3 in for x."],
    ["expr /. {x -> 3, y -> 4}", "Several."],
    ["expr //. rule", "Again and again, until nothing changes."],
    ["x -> f[x]  /  x_ :> f[x]", "Right side now; right side when it matches."],
    ["_, x_, _Integer, _String, x_Real", "Anything; named; by type."],
    ["x__, x___", "One or more; zero or more."],
    ["n_ /; n > 0, _?EvenQ", "With a condition; with a test."],
    ["Cases[list, _Integer], DeleteCases[list, 0], Count[list, _String]", "Keep; drop; count the matches."],
    ["MatchQ[x, {_, _}]", "Does it fit?"],
    ["f[x_Integer] := ..., f[x_List] := ...", "A different definition for each type."],
  ],
  code: String.raw`Print[x^2 + y /. {x -> 3, y -> 1}]
Print[{1, "a", 2.5, 7} // Cases[#, _Integer] &]
Print[DeleteCases[{3, 0, 5, 0}, 0]]
Print[{1, -2, 3} /. n_ /; n < 0 -> 0]
Print[Cases[{{"Ana", 61}, {"Ben", 64}}, {name_, t_} /; t < 62 :> name]]

area[circle[r_]] := Pi r^2
area[rect[w_, h_]] := w h
Print[area /@ {circle[1], rect[2, 3]}]
Print[MatchQ[{1, 2}, {_, _}], " ", MatchQ[5, _String]]`,
  gotchas: ["x -> 3 changes only this one expression. x = 3 changes x everywhere.", "Patterns match the stored form. 1/x is stored as x^-1, so a rule for 1/a_ may not fit. FullForm shows it."],
  docs: [["Patterns", "https://reference.wolfram.com/language/tutorial/Patterns.html"], ["Transformation rules", "https://reference.wolfram.com/language/tutorial/TransformationRulesAndDefinitions.html"]], see: ["wl-functions", "wl-algebra"] },
{ id: "wl-control", title: "If, Which & Loops", cat: "Basics", tags: ["do", "while", "for", "switch", "table", "print", "check", "quiet", "timing", "break", "condition", "return"],
  sum: "Reach for Table, Map or Select first. A loop is rarely needed.",
  syn: [
    ["If[x > 0, a, b]", "a when true, otherwise b."],
    ["Which[t1, a, t2, b, True, c]", "First test that's true."],
    ["Switch[x, 1, a, _String, b, _, c]", "First pattern that fits."],
    ["Piecewise[{{x^2, x < 1}, {x, x >= 1}}]", "One formula with several cases."],
    ["Do[expr, {i, 5}], Do[expr, {v, list}]", "Repeat; go through a list."],
    ["While[test, expr], Break[], Continue[]", "Repeat; leave; next round."],
    ["a; b; c", "One after the other. The last is the result."],
    ["&& || ! == != === ", "And, or, not, equal, not equal, exactly the same."],
    ["Quiet[expr], Check[expr, fallback]", "Hide messages; use this if it complained."],
    ["AbsoluteTiming[expr]", "Seconds, and the result."],
  ],
  code: String.raw`grade[s_] := Which[s >= 90, "A", s >= 80, "B", True, "-"]
Print[grade /@ {95, 85, 40}]

kind[x_] := Switch[x, _Integer, "whole", _Real, "decimal", _String, "text", _, "other"]
Print[kind /@ {1, 2.5, "a", {1}}]

n = 27; steps = 0;
While[n != 1,
  n = If[EvenQ[n], n/2, 3 n + 1];
  steps++
]
Print[steps]
Print[x === y, " ", x == y]`,
  gotchas: ["x == y stays unanswered when Mathematica can't tell. === always gives True or False.", "A comma inside While or If starts the next part. Use ; between steps."],
  docs: [["Procedural programming", "https://reference.wolfram.com/language/guide/ProceduralProgramming.html"], ["Conditionals", "https://reference.wolfram.com/language/guide/Conditionals.html"]], see: ["wl-functions"] },
{ id: "wl-algebra", title: "Algebra & Solving", cat: "Math", tags: ["solve", "nsolve", "findroot", "reduce", "simplify", "expand", "factor", "equation", "minimize", "assumptions", "apart", "together", "roots", "inequality"],
  sum: "Equations need ==. Answers come back as rules.",
  syn: [
    ["Solve[x^2 - 5 x + 6 == 0, x]", "Exact answers."],
    ["Solve[{x + y == 5, x - y == 1}, {x, y}]", "Several unknowns."],
    ["x /. First[Solve[...]]", "Take the first answer as a value."],
    ["NSolve[eq, x], NSolve[eq, x, Reals]", "Decimals; only real answers."],
    ["FindRoot[Cos[x] == x, {x, 1}]", "Any equation, starting near 1."],
    ["Reduce[x^2 < 4, x, Reals]", "Inequalities, and every special case."],
    ["Simplify[expr], FullSimplify[expr]", "Tidy; try harder."],
    ["Simplify[Sqrt[x^2], x > 0]", "With something you know."],
    ["Expand[(x + 1)^3], Factor[x^2 - 1], Collect[expr, x]", "Multiply out; factor; sort by x."],
    ["Together[expr], Apart[expr], Cancel[expr]", "One fraction; split fractions; shorten."],
    ["Coefficient[p, x, 2], CoefficientList[p, x]", "Read off numbers."],
    ["Minimize[x^2 - 2 x, x], NMinimize[...], FindMinimum[f, {x, 1}]", "Smallest value: exact; by numbers; near 1."],
  ],
  code: String.raw`ans = Solve[x^2 - 5 x + 6 == 0, x];
Print[ans]
Print[x /. ans]

Print[Solve[{a + b == 5, a - b == 1}, {a, b}]]
Print[Solve[k t^2 / 2 == h, t] // InputForm]
Print[FindRoot[Cos[x] == x, {x, 1}]]

Print[Factor[x^3 - x] // InputForm]
Print[Expand[(x + y)^2] // InputForm]
Print[Simplify[Sin[x]^2 + Cos[x]^2]]
Print[Apart[1/(x^2 - 1)] // InputForm]`,
  gotchas: ["Solve[x = 5, x] stores 5 in x and breaks the next lines. Clear[x] fixes it.", "After x /. Solve[...] x itself still has no value.", "Solve gives complex answers too. Add Reals at the end to leave them out."],
  docs: [["Solve", "https://reference.wolfram.com/language/ref/Solve.html"], ["Equation solving", "https://reference.wolfram.com/language/guide/EquationSolving.html"]], see: ["wl-patterns", "wl-calculus"] },
{ id: "wl-calculus", title: "Calculus & Differential Equations", cat: "Math", tags: ["derivative", "integral", "integrate", "limit", "series", "taylor", "dsolve", "ndsolve", "sum", "laplace", "fourier", "partial", "gradient", "ode"],
  sum: "D and Integrate give formulas. The names that start with N give numbers.",
  syn: [
    ["D[Sin[x]^2, x], D[f, {x, 2}], D[f, x, y]", "Derivative; second; mixed."],
    ["f'[x], f''[0]", "Derivative of a function you defined."],
    ["Integrate[x^2, x], Integrate[x^2, {x, 0, 3}]", "Formula; between limits."],
    ["NIntegrate[Exp[-x^2], {x, 0, 1}]", "Only the number."],
    ["Limit[Sin[x]/x, x -> 0]", "Limit."],
    ["Series[Exp[x], {x, 0, 3}] // Normal", "Taylor, as a plain polynomial."],
    ["Sum[1/n^2, {n, 1, Infinity}]", "Exact sum."],
    ["DSolve[{y'[t] == -2 y[t], y[0] == 1}, y[t], t]", "Formula for a differential equation."],
    ["s = NDSolveValue[{y'[t] == -y[t]^2, y[0] == 1}, y, {t, 0, 5}]", "By numbers. Then s[2.5] or Plot[s[t], {t, 0, 5}]."],
    ["Grad[f, {x, y}], Div[v, {x, y}], Curl[...]", "Vector calculus."],
    ["LaplaceTransform[f, t, s], FourierTransform[f, t, w]", "Transforms."],
  ],
  code: String.raw`Print[D[Sin[x]^2, x] // InputForm]
Print[Integrate[x^2 Exp[x], x] // InputForm]
Print[Integrate[Exp[-x^2], {x, -Infinity, Infinity}] // InputForm]
Print[NIntegrate[Exp[-x^2], {x, 0, 1}]]
Print[Limit[Sin[x]/x, x -> 0]]
Print[Normal[Series[Exp[x], {x, 0, 3}]] // InputForm]
Print[DSolve[y'[t] == -2 y[t], y[t], t] // InputForm]

height[t_] := h0 + v t - g t^2 / 2
Print[height'[t] // InputForm]
Print[Solve[height'[t] == 0, t] // InputForm]`,
  gotchas: ["In a differential equation write y[t] and y'[t] with ==, never just y.", "If Integrate gives your question back, there's no formula it knows. Use NIntegrate with limits.", "C[1] in an answer is an unknown constant. Give a starting value to get rid of it."],
  docs: [["Calculus", "https://reference.wolfram.com/language/guide/Calculus.html"], ["Differential equations", "https://reference.wolfram.com/language/guide/DifferentialEquations.html"]], see: ["wl-algebra", "wl-plots"] },
{ id: "wl-matrices", title: "Matrices & Vectors", cat: "Math", tags: ["linear algebra", "dot", "inverse", "eigenvalues", "det", "transpose", "linearsolve", "matrixform", "identity", "norm", "cross"],
  sum: "A matrix is a list of rows. The dot multiplies.",
  syn: [
    ["m = {{1, 2}, {3, 4}}; m // MatrixForm", "Make; show as a grid."],
    ["a . b", "Matrix product. a b multiplies item by item."],
    ["Inverse[m], Det[m], Transpose[m], Tr[m], MatrixRank[m]", "Matrix facts."],
    ["LinearSolve[m, b]", "Solve m x = b."],
    ["LeastSquares[m, b]", "Best fit, when there are too many equations."],
    ["Eigenvalues[m], Eigensystem[m]", "Values; values and vectors."],
    ["MatrixPower[m, 5], MatrixExp[m]", "Not m^5: that's item by item."],
    ["IdentityMatrix[3], DiagonalMatrix[{1, 2}], ConstantArray[0, {2, 3}]", "Ready-made."],
    ["Norm[v], Normalize[v], Cross[a, b], a . b", "Vectors."],
  ],
  code: String.raw`m = {{2, 1}, {1, 3}};
Print[m . m]
Print[m * m]
Print[LinearSolve[m, {3, 5}] // InputForm]
Print[Inverse[m] // InputForm]
Print[Eigenvalues[{{2, 1}, {1, 2}}]]
Print[MatrixPower[{{1, 1}, {1, 0}}, 10]]
Print[Det[{{a, b}, {c, d}}] // InputForm]
Print[Cross[{1, 0, 0}, {0, 1, 0}], " ", Norm[{3, 4}]]`,
  gotchas: ["m = {{1, 2}, {3, 4}} // MatrixForm stores the picture, not the matrix, and later math fails. Show it on a separate line.", "Exact eigenvalues of a large matrix can take forever. Use N[m] first."],
  docs: [["Matrices and linear algebra", "https://reference.wolfram.com/language/guide/MatricesAndLinearAlgebra.html"], ["LinearSolve", "https://reference.wolfram.com/language/ref/LinearSolve.html"]], see: ["wl-lists"] },
{ id: "wl-plots", title: "Plots", cat: "Data & plots", tags: ["plot", "listplot", "plot3d", "manipulate", "parametric", "contour", "histogram", "show", "export", "legend", "label", "color", "slider", "barchart"],
  sum: "Plot[formula, {x, from, to}]. Options go at the end with ->.",
  syn: [
    ["Plot[Sin[x], {x, 0, 10}]", "A formula."],
    ["Plot[{Sin[x], Cos[x]}, {x, 0, 10}, PlotLegends -> \"Expressions\"]", "Several."],
    ["ListPlot[data], ListLinePlot[data]", "Points; joined. data is {{x, y}, ...}."],
    ["Plot3D[x^2 - y^2, {x, -2, 2}, {y, -2, 2}]", "Surface."],
    ["ContourPlot[x^2 + y^2 == 1, {x, -1, 1}, {y, -1, 1}]", "A curve from an equation."],
    ["ParametricPlot[{Cos[t], Sin[2 t]}, {t, 0, 2 Pi}]", "A path."],
    ["Histogram[x], BarChart[x], BoxWhiskerChart[x]", "Data."],
    ["LogPlot[...], LogLogPlot[...]", "Log axes."],
    ["Manipulate[Plot[Sin[a x], {x, 0, 10}], {a, 1, 5}]", "With a slider."],
    ["Show[p1, p2]", "On top of each other."],
    ["AxesLabel -> {\"t\", \"V\"}, PlotLabel -> \"Decay\", PlotRange -> {0, 1}", "Labels and limits."],
    ["PlotStyle -> {Red, Dashed, Thick}, ImageSize -> 500", "Look."],
    ["Export[\"plot.pdf\", p]", "Save. Also .png and .svg."],
  ],
  code: String.raw`decay = Plot[{Exp[-t] Cos[4 Pi t], Exp[-t]}, {t, 0, 2},
  PlotStyle -> {Automatic, Dashed},
  Frame -> True, FrameLabel -> {"Time (s)", "Amplitude"},
  PlotLegends -> {"signal", "envelope"}]

data = Table[{t, Exp[-t] + RandomReal[{-0.05, 0.05}]}, {t, 0, 2, 0.1}];
Show[decay, ListPlot[data, PlotStyle -> Red]]

Export["decay.pdf", decay, ImageSize -> 500]`,
  norun: "It draws a chart, which can't be shown as text.",
  gotchas: ["An empty plot usually means a letter has no value, or an old value was stored in x.", "Show uses the first plot's range. Put the widest one first, or add PlotRange -> All."],
  docs: [["Function visualization", "https://reference.wolfram.com/language/guide/FunctionVisualization.html"], ["Data visualization", "https://reference.wolfram.com/language/guide/DataVisualization.html"], ["Manipulate", "https://reference.wolfram.com/language/ref/Manipulate.html"]], see: ["wl-calculus", "wl-data"] },
{ id: "wl-data", title: "Data, Text & Fitting", cat: "Data & plots", tags: ["association", "import", "export", "csv", "fit", "findfit", "linearmodelfit", "stringsplit", "groupby", "dataset", "json", "string", "statistics", "interpolation"],
  sum: "An association looks things up by name. Import reads almost any file.",
  syn: [
    ["a = <|\"led\" -> 40, \"cap\" -> 12|>; a[\"led\"]", "Association: make; look up."],
    ["Keys[a], Values[a], AppendTo[a, \"fan\" -> 2]", "Names; values; add."],
    ["Counts[list], GroupBy[rows, First -> Last, Mean]", "Count; one answer per group."],
    ["Import[\"d.csv\"], Rest[Import[\"d.csv\"]]", "Rows as lists; without the header."],
    ["Export[\"out.csv\", rows]", "Write. Also .xlsx, .json."],
    ["SetDirectory[NotebookDirectory[]]", "Look for files next to this notebook."],
    ["Fit[data, {1, x}, x]", "Straight line. {1, x, x^2} for a parabola."],
    ["LinearModelFit[data, x, x][\"RSquared\"]", "With statistics."],
    ["FindFit[data, a Exp[-b x], {a, b}, x]", "Any formula. NonlinearModelFit adds statistics."],
    ["f = Interpolation[data]; f[2.5]", "A smooth curve through the points."],
    ["Mean, Median, StandardDeviation, Variance, Quantile[x, 0.9]", "Statistics."],
    ["StringSplit[s, \",\"], StringReplace[s, \"a\" -> \"b\"], StringJoin[a, b]", "Text."],
    ["ToExpression[\"3.5\"], ToString[x]", "Text to number, and back."],
  ],
  code: String.raw`stock = <|"led" -> 40, "cap" -> 12|>;
Print[stock["led"], " ", Keys[stock]]
AppendTo[stock, "fan" -> 2];
Print[Values[stock]]

Print[StringSplit["temp=21.5;fan=on", {"=", ";"}]]
Print[StringReplace["a-b-c", "-" -> "/"]]
Print[ToExpression["3.5"] + 1]

x = {2, 4, 4, 5};
Print[{Mean[x], Median[x], N[StandardDeviation[x]]} // InputForm]`,
  gotchas: ["A missing name gives Missing[\"KeyAbsent\", ...], not an error. Lookup[a, \"x\", 0] gives 0 instead.", "ToExpression runs whatever is in the text. Don't use it on text from strangers.", "FindFit needs a decent first guess for curves: {{a, 1}, {b, 0.5}}."],
  docs: [["Associations", "https://reference.wolfram.com/language/guide/Associations.html"], ["Import and export", "https://reference.wolfram.com/language/guide/ImportingAndExporting.html"], ["Curve fitting", "https://reference.wolfram.com/language/guide/CurveFittingAndApproximateFunctions.html"]], see: ["wl-lists", "wl-plots"] });

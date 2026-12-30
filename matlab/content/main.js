ENTRIES.push(
{ id: "m-basics", title: "Variables, Math & Output", cat: "Basics", tags: ["fprintf", "disp", "format long", "clear", "clc", "workspace", "types", "int32", "double", "logical", "help"],
  sum: "End a line with ; to keep it quiet.",
  syn: [
    ["x = 5;", "Store. Numbers are double: decimals with about 16 digits."],
    ["+ - * / ^, mod(a, b), rem(a, b)", "Math. mod keeps the sign of b, rem of a."],
    ["sqrt(x), exp(x), log(x), log10(x), abs(x)", "log is natural."],
    ["round(x), round(x, 2), floor(x), ceil(x), fix(x)", "Rounding. fix cuts toward zero."],
    ["pi, eps, Inf, NaN, 1i", "Constants."],
    ["isnan(x)", "NaN == NaN is false."],
    ["fprintf('%.2f V\\n', v)", "%d whole, %f decimal, %e scientific, %g short, %s text."],
    ["disp(x), sprintf('%d', n), num2str(x)", "Show; make text."],
    ["format long, format short", "How many digits are shown."],
    ["int32(5), single(2.5), logical(1)", "Other types."],
    ["clear, clc, close all, who", "Delete variables; clear the screen; close the figures; list variables."],
    ["help fft, doc fft", "Help."],
  ],
  code: String.raw`x = 7;
fprintf('%d %.3f %e %g\n', x, x / 3, x * 1000, 0.5)
fprintf('%d: %.1f\n', [1 2 3; 10.5 20.5 30.5])     % repeats, down the columns
disp(mod(-7, 3)), disp(rem(-7, 3))
disp(0.1 + 0.2 == 0.3)
disp(abs(0.1 + 0.2 - 0.3) < 1e-9)
disp(int32(7) / int32(2))                          % rounds, doesn't cut off
fprintf('%s\n', num2str(pi, 8))`,
  gotchas: ["Integers round and stop at their limit: uint8(200) + 100 is 255.", "i and j are the imaginary unit until you use them as loop counters. Write 1i to be safe."],
  docs: [["Operators and elementary operations", "https://www.mathworks.com/help/matlab/operators-and-elementary-operations.html"], ["fprintf", "https://www.mathworks.com/help/matlab/ref/fprintf.html"]], see: ["m-matrices"] },
{ id: "m-matrices", title: "Matrices & Indexing", cat: "Basics", tags: ["array", "linspace", "zeros", "ones", "size", "end", "find", "logical", "sort", "reshape", "colon", "transpose", "vector", "element-wise", "dot"],
  sum: "A(row, column), from 1. Add a dot to work item by item: .* ./ .^",
  syn: [
    ["[1 2; 3 4], 0:0.1:1, linspace(0, 1, 11)", "Rows; start:step:end; 11 even steps."],
    ["zeros(2, 3), ones(3), eye(3), rand(2), randn(1, 5)", "Filled."],
    ["A(2, 1), A(1, :), A(:, 2), A(end, end)", "Item; row; column; last."],
    ["A(:)", "Everything as one column."],
    ["x(x > 3), find(x > 3), x(x < 0) = 0", "Values that pass; positions; change them."],
    ["A * B, A .* B, A', A.^2", "Matrix product; item by item; flip; square each."],
    ["size(A), size(A, 1), numel(A), length(x)", "Sizes. Prefer numel to length."],
    ["sum(A), sum(A, 2), sum(A, 'all')", "Each column; each row; everything."],
    ["mean(x), median(x), std(x), max(x), cumsum(x), diff(x)", "Summaries."],
    ["[m, at] = max(x), [s, order] = sort(x, 'descend')", "With the position."],
    ["[A B], [A; B], repmat(A, 2, 3), reshape(A, 3, [])", "Side by side; stacked; repeat; new shape."],
    ["unique(x), ismember(3, x), any(x > 5), all(x > 0)", "Sets and tests."],
    ["x(2) = [], isempty(x)", "Delete an item; is it empty."],
  ],
  code: String.raw`A = [1 2 3; 4 5 6];
disp(A(2, :))
disp(A(:, end)')
disp(sum(A)), disp(sum(A, 2)')
disp(A .* A)
disp(A * A')

x = [5 -2 9 -7];
x(x < 0) = 0;
disp(x)
[best, at] = max(x);
fprintf('%d at %d\n', best, at)
disp(reshape(1:6, 2, 3))            % fills column by column
disp([1 2 3] + [10; 20])            % row + column: every combination`,
  gotchas: ["x^2 on a list is an error: write x.^2.", "Row plus column doesn't fail. It makes a whole matrix. If a result is unexpectedly huge, check size().", "1:n is a row. Many functions give back columns."],
  docs: [["Matrix indexing", "https://www.mathworks.com/help/matlab/math/array-indexing.html"], ["Array vs. matrix operations", "https://www.mathworks.com/help/matlab/matlab_prog/array-vs-matrix-operations.html"]], see: ["m-math"] },
{ id: "m-control", title: "if, switch & Loops", cat: "Basics", tags: ["for", "while", "break", "continue", "try", "catch", "error", "elseif", "preallocate", "vectorize", "tic", "toc"],
  sum: "Every block closes with end.",
  syn: [
    ["if a && b ... elseif c ... else ... end", "Choose. ~ is not, ~= is not equal."],
    ["switch kind; case 'led'; case {'a', 'b'}; otherwise; end", "By value; several values in { }."],
    ["for i = 1:numel(x) ... end", "Positions."],
    ["for v = x ... end", "Values, if x is a row."],
    ["while true ... break ... continue ... end", "Repeat; leave; next round."],
    ["y = zeros(1, n);", "Before a loop that fills y. Much faster."],
    ["try ... catch err ... disp(err.message) ... end", "Handle an error."],
    ["error('Bad size: %d', n), assert(n > 0, 'n must be positive')", "Stop with a message."],
    ["tic; f(x); toc", "How long it takes."],
    ["if isempty(x), return, end", "Leave early."],
  ],
  code: String.raw`for kind = {'led', 'fan', 'pump'}
    switch kind{1}
        case 'led'
            disp('light')
        case {'fan', 'motor'}
            disp('spins')
        otherwise
            disp('unknown')
    end
end

try
    error('demo:size', 'Bad size: %d', 3)
catch err
    disp(err.message)
    disp(err.identifier)
end

n = 5;
y = zeros(1, n);
for i = 1:n
    y(i) = i^2;
end
disp(y)
disp((1:n).^2)          % the same without a loop`,
  gotchas: ["if x where x is a list is true only when every item is nonzero, and false when it's empty. Say what you mean with any or all.", "MATLAB's switch doesn't fall through, so it needs no break."],
  docs: [["Loops and conditional statements", "https://www.mathworks.com/help/matlab/control-flow.html"], ["Vectorization", "https://www.mathworks.com/help/matlab/matlab_prog/vectorization.html"]], see: ["m-functions"] },
{ id: "m-functions", title: "Functions", cat: "Basics", tags: ["anonymous", "handle", "arrayfun", "cellfun", "nargin", "arguments", "output", "varargin", "nested", "return"],
  sum: "One function per file, named like the file, or several inside a script.",
  syn: [
    ["function y = f(x) ... end", "One result."],
    ["function [lo, hi] = limits(x) ... end", "Several."],
    ["[~, hi] = limits(x)", "Skip a result."],
    ["f = @(x) x.^2 + 1;", "One-line function."],
    ["g = @sin; g(pi)", "Point to a function, to pass it on."],
    ["arrayfun(f, x), cellfun(@numel, c)", "On every item."],
    ["cellfun(@upper, c, 'UniformOutput', false)", "When results aren't single numbers."],
    ["if nargin < 2, n = 1; end", "Default for a missing input."],
    ["varargin, varargout, nargout", "Any number of inputs and outputs."],
    ["arguments; x (1,:) double; n (1,1) = 1; end", "Check inputs and set defaults (not in Octave)."],
    ["persistent n", "Keeps its value between calls."],
  ],
  code: String.raw`offset = 10;
add = @(x) x + offset;       % remembers offset as it is now
offset = 99;
disp(add(1))

function [lo, hi] = limits(x, scale)
    if nargin < 2
        scale = 1;
    end
    lo = min(x) * scale;
    hi = max(x) * scale;
end

[a, b] = limits([3 9 4]);
fprintf('%d %d\n', a, b)
[~, b] = limits([3 9 4], 10);
disp(b)
disp(cellfun(@numel, {'a', 'bcd', ''}))
disp(integral(@(x) x.^2, 0, 3))`,
  gotchas: ["If a function's file has a different name, MATLAB uses the file's name.", "Functions you hand to integral, fplot and the like get whole lists. Use .* and .^ in them.", "Before R2024a, functions in a script had to be at the end."],
  docs: [["Functions", "https://www.mathworks.com/help/matlab/functions.html"], ["Anonymous functions", "https://www.mathworks.com/help/matlab/matlab_prog/anonymous-functions.html"]], see: ["m-control"] },
{ id: "m-text", title: "Text, Cells & Structs", cat: "Data", tags: ["string", "char", "strsplit", "strrep", "regexp", "cell array", "struct", "fieldnames", "containers.Map", "dictionary", "strcmp", "num2str"],
  sum: "Cells hold things of any kind, structs have named fields.",
  syn: [
    ["'text' or \"text\"", "char: a list of letters; string: one item (since R2016b)."],
    ["strcmp(a, b), strcmpi(a, b)", "Equal; ignoring capitals."],
    ["[a ' ' b], strcat(a, b), strjoin(c, ', ')", "Join."],
    ["strsplit(s, ','), strtrim(s), strrep(s, 'a', 'b')", "Cut; trim; replace."],
    ["upper(s), numel(s), s(1:3), fliplr(s)", "Capitals; length; part; reverse."],
    ["contains(s, 'x'), startsWith(s, 'x')", "Tests (not in Octave 8; use strfind there)."],
    ["regexp(s, '\\d+', 'match')", "Find by pattern."],
    ["str2double('3.5')", "To a number; NaN if it isn't one."],
    ["c = {1, 'two', [3 4]}; c{2}", "Cell. { } takes the content, ( ) a smaller cell."],
    ["s.name = 'Ana'; s.laps = [61 60];", "Struct."],
    ["s(2).name = 'Ben'; {s.name}", "List of structs; one field of them all."],
    ["fieldnames(s), isfield(s, 'name'), s.(key)", "Fields; test; pick by a variable."],
    ["m = containers.Map(); m('a') = 1; isKey(m, 'a')", "Lookup by key. Newer MATLAB also has dictionary."],
  ],
  code: String.raw`line = ' temp=21.5; fan=on ';
parts = strsplit(strtrim(line), ';');
for p = parts
    kv = strsplit(strtrim(p{1}), '=');
    fprintf('%-5s%s\n', kv{1}, kv{2})
end

laps = struct('driver', {'Ana', 'Ben'}, 'time', {60.9, 61.8});
[~, i] = min([laps.time]);
disp(laps(i).driver)
disp(strjoin({laps.driver}, ' + '))

nums = regexp('run 12, lap 3', '\d+', 'match');
disp(str2double(nums))

m = containers.Map();
m('red') = 3;  m('blue') = 1;
fprintf('%s=%d\n', 'red', m('red'))`,
  gotchas: ["'abc' == 'abd' compares letter by letter, and is an error for different lengths. Use strcmp.", "c(2) is a cell with one item in it. c{2} is the item.", "'a' + 1 is 98, because letters are numbers. \"a\" + 1 is \"a1\"."],
  docs: [["Characters and strings", "https://www.mathworks.com/help/matlab/characters-and-strings.html"], ["Cell arrays", "https://www.mathworks.com/help/matlab/cell-arrays.html"], ["Structures", "https://www.mathworks.com/help/matlab/structures.html"]], see: ["m-files"] },
{ id: "m-files", title: "Files & Tables", cat: "Data", tags: ["readtable", "writetable", "csv", "excel", "load", "save", "mat", "table", "groupsummary", "readmatrix", "datetime", "import", "fopen", "timetable"],
  sum: "readtable for data with column names, readmatrix for plain numbers, save and load for MATLAB's own format.",
  syn: [
    ["T = readtable('data.csv')", "Also reads .xlsx and .txt."],
    ["T.temp, T(1:5, :), T(T.temp > 20, :)", "Column; rows; rows that pass."],
    ["T.f = T.temp * 9 / 5 + 32;", "Add a column."],
    ["head(T), summary(T), height(T)", "First look."],
    ["sortrows(T, 'temp', 'descend')", "Sort."],
    ["groupsummary(T, 'room', 'mean', 'temp')", "One row per group."],
    ["innerjoin(A, B), outerjoin(A, B)", "Combine two tables."],
    ["writetable(T, 'out.csv')", "Write."],
    ["readmatrix('d.csv'), writematrix(A, 'd.csv')", "Numbers only."],
    ["save run1.mat x y, S = load('run1.mat')", "Keep variables; get them back as S.x, S.y."],
    ["datetime('2026-12-30'), days(3)", "Dates."],
    ["fid = fopen('log.txt'); line = fgetl(fid); fclose(fid);", "Read text yourself."],
  ],
  code: String.raw`T = table([1; 2; 3; 4], {'lab'; 'hall'; 'lab'; 'hall'}, [21; 18; 24; 19], ...
          'VariableNames', {'id', 'room', 'temp'});

warm = T(T.temp > 20, {'room', 'temp'})
G = groupsummary(T, 'room', 'mean', 'temp')

writetable(T, 'rooms.csv')
back = readtable('rooms.csv');
disp(height(back))`,
  norun: "Octave has no tables, so this one needs MATLAB.",
  gotchas: ["load without an output drops its variables into your workspace and overwrites ones with the same name. Use S = load(...).", "T(:, 'temp') is a table with one column. T.temp or T{:, 'temp'} gives the numbers.", "Column names with spaces need T.('Lap time')."],
  docs: [["Tables", "https://www.mathworks.com/help/matlab/tables.html"], ["Data import and export", "https://www.mathworks.com/help/matlab/data-import-and-export.html"]], see: ["m-text", "m-plots"] },
{ id: "m-plots", title: "Plots", cat: "Math & plots", tags: ["plot", "figure", "subplot", "tiledlayout", "legend", "xlabel", "histogram", "surf", "contour", "hold on", "exportgraphics", "scatter", "semilogy"],
  sum: "plot draws, the lines after it label. hold on keeps adding to the same axes.",
  syn: [
    ["plot(x, y), plot(x, y, 'r--o', 'LineWidth', 1.5)", "Line; red, dashed, with circles."],
    ["scatter(x, y), bar(x), histogram(x), boxchart(x), errorbar(x, y, e)", "Other kinds."],
    ["hold on, hold off", "Add to the chart; start over next time."],
    ["title('Lap 3'), xlabel('Time (s)'), ylabel('Speed (km/h)')", "Text."],
    ["legend('front', 'rear', 'Location', 'best'), grid on", "Legend and grid."],
    ["xlim([0 10]), axis equal, axis tight", "Limits; same scale; no margins."],
    ["semilogy(x, y), loglog(x, y)", "Log axes."],
    ["figure, subplot(2, 1, 1), tiledlayout(2, 1); nexttile", "New window; several charts in one."],
    ["yyaxis right", "Second y axis."],
    ["fplot(@(x) sin(x), [0 10])", "Draw a function."],
    ["[X, Y] = meshgrid(-2:0.1:2); surf(X, Y, X.^2 + Y.^2)", "3-D. contour(X, Y, Z) for lines."],
    ["exportgraphics(gcf, 'plot.pdf'), saveas(gcf, 'plot.png')", "Save."],
  ],
  code: String.raw`t = linspace(0, 2, 200);
y = exp(-t) .* cos(2 * pi * 2 * t);

figure
plot(t, y, 'LineWidth', 1.5)
hold on
plot(t, exp(-t), 'k--')
grid on
xlabel('Time (s)')
ylabel('Amplitude')
legend('signal', 'envelope')
exportgraphics(gcf, 'decay.png', 'Resolution', 300)`,
  norun: "It draws a chart, which can't be shown as text.",
  gotchas: ["If a new plot replaced the old one, you forgot hold on.", "plot(y) without x uses 1, 2, 3 for x.", "For a paper, save as PDF. It stays sharp at any size."],
  docs: [["Types of MATLAB plots", "https://www.mathworks.com/help/matlab/creating_plots/types-of-matlab-plots.html"], ["Plot gallery", "https://www.mathworks.com/products/matlab/plot-gallery.html"]], see: ["m-math"] },
{ id: "m-math", title: "Linear Algebra, Fitting & ODEs", cat: "Math & plots", tags: ["backslash", "inv", "eig", "polyfit", "interp1", "fzero", "fminsearch", "integral", "ode45", "fft", "filter", "svd", "lsqcurvefit", "trapz", "gradient"],
  sum: "Solve, fit, integrate and simulate.",
  syn: [
    ["x = A \\ b", "Solve A x = b. With more rows than unknowns: the best fit."],
    ["inv(A), det(A), rank(A), [V, D] = eig(A), svd(A)", "Matrix facts."],
    ["norm(v), dot(a, b), cross(a, b)", "Vectors."],
    ["p = polyfit(x, y, 1); polyval(p, 5)", "Line fit; its value at 5."],
    ["interp1(x, y, 2.5), interp1(x, y, xq, 'spline')", "Between points."],
    ["fzero(@(x) cos(x) - x, 1)", "Where a function is zero, starting near 1."],
    ["fminsearch(@(p) f(p), [0 0])", "Smallest value, several variables."],
    ["integral(@(x) x.^2, 0, 3), trapz(t, y), cumtrapz(t, y)", "Area under a function; under data."],
    ["gradient(y, dt), diff(y) ./ diff(t)", "Slope of data."],
    ["[t, y] = ode45(@(t, y) -2 * y, [0 5], 1)", "Simulate y' = -2 y from y(0) = 1."],
    ["Y = fft(x); P = abs(Y(1:n/2+1)) / n;", "Frequencies. Step is fs/n."],
    ["movmean(x, 5), filter(b, a, x)", "Smooth; filter."],
  ],
  code: String.raw`A = [2 1; 1 3];
disp((A \ [3; 5])')

x = 0:4;  y = [1.1 2.9 5.2 7.1 8.8];
p = polyfit(x, y, 1);
fprintf('slope %.2f, offset %.2f, at 5: %.2f\n', p(1), p(2), polyval(p, 5))

fprintf('%.4f\n', fzero(@(x) cos(x) - x, 1))
fprintf('%.4f\n', integral(@(x) exp(-x.^2), 0, 1))
fprintf('%.2f\n', interp1([0 10], [0 50], 2.5))

% mass on a spring: x'' = -k/m x, written as two first-order equations
[t, s] = ode45(@(t, s) [s(2); -4 * s(1)], [0 pi], [1; 0]);
fprintf('x(pi) = %.2f\n', s(end, 1))

fs = 100;  time = (0:fs-1) / fs;
P = abs(fft(sin(2 * pi * 12 * time)));
[~, k] = max(P(1:fs/2));
fprintf('peak at %d Hz\n', (k - 1) * fs / fs)`,
  gotchas: ["Use A \\ b, not inv(A) * b. It's faster and loses fewer digits.", "'Matrix is close to singular' means the answer can't be trusted. Look at cond(A).", "If ode45 takes forever, the problem is stiff. Try ode15s."],
  docs: [["Linear algebra", "https://www.mathworks.com/help/matlab/linear-algebra.html"], ["Choose an ODE solver", "https://www.mathworks.com/help/matlab/math/choose-an-ode-solver.html"], ["fft", "https://www.mathworks.com/help/matlab/ref/fft.html"]], see: ["m-matrices", "m-plots"] },
{ id: "m-tools", title: "Editor, Debugging & Octave", cat: "Tools", tags: ["breakpoint", "shortcuts", "section", "live script", "toolbox", "octave", "profile", "batch", "command line", "path", "simulink"], lang: "matlab",
  sum: "Useful keys, and what's different in Octave.",
  syn: [
    ["F5", "Run the script."],
    ["Ctrl+Enter | Cmd+Enter", "Run this section. %% starts a new one."],
    ["F9 | Shift+F7", "Run the selected lines."],
    ["Ctrl+R, Ctrl+Shift+R | Cmd+/, Cmd+Option+/", "Comment; uncomment. Linux: Ctrl+/."],
    ["Ctrl+I | Cmd+I", "Fix the indentation."],
    ["Ctrl+C", "Stop a running program. Works in the Command Window."],
    ["dbstop if error", "Pause where it fails, with its variables. dbquit leaves."],
    ["profile on; f(x); profile viewer", "Which lines are slow."],
    ["addpath('lib'), which sum", "Use another folder; which file is used."],
    ["ver, license('test', 'Signal_Toolbox')", "Installed toolboxes."],
    ["matlab -batch \"run('main.m')\"", "Run from a terminal."],
    ["pkg install -forge signal; pkg load signal", "Octave: add a package."],
  ],
  gotchas: ["Octave also accepts x += 1, != and # comments. MATLAB doesn't, so avoid them in shared code.", "Octave has no Simulink, no tables and only some of the toolboxes.", "If a built-in function acts strangely, you may have a variable or file with its name. Check with which."],
  docs: [["MATLAB keyboard shortcuts", "https://www.mathworks.com/help/matlab/matlab_env/keyboard-shortcuts.html"], ["Debug MATLAB code", "https://www.mathworks.com/help/matlab/matlab_prog/debugging-process-and-features.html"], ["GNU Octave", "https://octave.org/"]], see: ["m-functions"] });

window.GUIDE = {
  id: "matlab", name: "MATLAB", lang: "matlab",
  intro: "Matrices, signals and plots.",
  groups: [
    { name: "Basics", categories: ["Basics"] },
    { name: "Data", categories: ["Data"] },
    { name: "Math & plots", categories: ["Math & plots"] },
    { name: "Tools", categories: ["Tools"] },
  ],
  picks: [
    ["Numbers", "matrix, [ ]", "m-matrices", "Everything is one, even a single number."],
    ["Rows with different kinds of columns", "table", "m-files", "Like a spreadsheet, with named columns."],
    ["Things of different sizes", "cell, { }", "m-text", ""],
    ["Named fields", "struct", "m-text", ""],
    ["Solve A x = b", "x = A \\ b", "m-math", "Faster and more accurate than inv(A) * b."],
    ["Fit a curve", "polyfit", "m-math", "fit or lsqcurvefit for other shapes, with a toolbox."],
    ["Simulate over time", "ode45", "m-math", "ode15s when it crawls."],
  ],
  footnote: "Outputs come from GNU Octave 8, a free program that runs most MATLAB code, not from MATLAB itself. Examples that need MATLAB say so and weren't run.",
  more: [
    ["MATLAB Onramp", "https://matlabacademy.mathworks.com/details/matlab-onramp/gettingstarted", "Free course from MathWorks. Runs in your browser."],
    ["MATLAB documentation", "https://www.mathworks.com/help/matlab/", "Every function, with examples."],
    ["GNU Octave manual", "https://docs.octave.org/latest/", "For the free alternative."],
  ],
};
window.ENTRIES = [];

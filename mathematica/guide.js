window.GUIDE = {
  id: "mathematica", name: "Mathematica", lang: "mathematica",
  intro: "The Wolfram Language: exact math, algebra and plots.",
  groups: [
    { name: "Basics", categories: ["Basics"] },
    { name: "Math", categories: ["Math"] },
    { name: "Data & plots", categories: ["Data & plots"] },
  ],
  picks: [
    ["Exact answers with letters", "Solve, Integrate, DSolve", "wl-algebra", ""],
    ["Only a number", "NSolve, NIntegrate, NDSolve", "wl-calculus", "Works when there's no exact answer."],
    ["A number near a starting guess", "FindRoot", "wl-algebra", "For any equation."],
    ["Run something on every item", "f /@ list", "wl-functions", "Short for Map."],
    ["Build a list from a formula", "Table", "wl-lists", ""],
    ["Look up by name", "Association, <| |>", "wl-data", ""],
    ["Use the answer from Solve", "expr /. answer", "wl-algebra", "Answers are rules, not values."],
  ],
  footnote: "Outputs come from Mathics 10, a free program that runs the basics of the language, not from Mathematica itself. InputForm keeps them on one line; without it, Mathematica draws fractions and powers as you'd write them. Examples that need Mathematica say so and weren't run.",
  more: [
    ["An Elementary Introduction to the Wolfram Language", "https://www.wolfram.com/language/elementary-introduction/", "Free book for beginners, with exercises."],
    ["Wolfram Language documentation", "https://reference.wolfram.com/language/", "Every function, with examples you can run."],
    ["Mathematica Stack Exchange", "https://mathematica.stackexchange.com/", "Questions and answers."],
  ],
};
window.ENTRIES = [];

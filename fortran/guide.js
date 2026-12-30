window.GUIDE = {
  id: "fortran", name: "Fortran", lang: "fortran",
  intro: "Modern Fortran for numbers and arrays, plus help reading the old kind.",
  groups: [
    { name: "Basics", categories: ["Basics"] },
    { name: "Building programs", categories: ["Building programs"] },
    { name: "Tools", categories: ["Tools"] },
  ],
  picks: [
    ["Accurate decimals", "real(real64)", "f-basics", "About 15 digits. Plain real has about 7."],
    ["An array whose size you learn later", "allocatable", "f-arrays", "Frees itself."],
    ["Give back one value", "function", "f-procedures", ""],
    ["Change or give back several", "subroutine", "f-procedures", "With intent(out)."],
    ["Share code between files", "module", "f-modules", "The compiler then checks every call."],
    ["Start a new project", "fpm", "f-build", "Builds, tests and downloads packages."],
  ],
  footnote: "Tested with gfortran 13 as Fortran 2018, with warnings treated as errors.",
  more: [
    ["Fortran-lang: learn", "https://fortran-lang.org/learn/", "The community's tutorials."],
    ["Fortran Discourse", "https://fortran-lang.discourse.group/", "Ask questions here."],
    ["Fortran Wiki", "https://fortranwiki.org/fortran/show/HomePage", "Explanations, libraries and code."],
    ["gfortran manual", "https://gcc.gnu.org/onlinedocs/gfortran/", "Compiler options."],
  ],
};
window.ENTRIES = [];

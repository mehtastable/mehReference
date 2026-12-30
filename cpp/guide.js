window.GUIDE = {
  id: "cpp", name: "C / C++", lang: "cpp",
  intro: "C17 fundamentals first, then the C++20 you'd write today. Each entry is labeled C or C++, because good C++ often looks nothing like good C.",
  groups: [
    { name: "C", categories: ["C basics", "C memory & data", "C in practice"] },
    { name: "C++ core", categories: ["C++ basics", "Classes & ownership"] },
    { name: "C++ library", categories: ["Containers & algorithms", "Error handling & values", "Generic code"] },
    { name: "Concurrency & I/O", categories: ["Concurrency & I/O"] },
    { name: "Build & debug", categories: ["Build & debug"] },
  ],
  picks: [
    ["A growable list (C++)", "std::vector", "vector-array", "The default container: contiguous memory, fast iteration."],
    ["A fixed-size array (C++)", "std::array", "vector-array", "Knows its size and doesn't decay to a pointer."],
    ["Lookup by key", "std::unordered_map", "maps-sets", "Average constant time. Use std::map when you need sorted keys."],
    ["One owner for a heap object", "std::unique_ptr", "smart-pointers", "Frees itself, with no reference counting."],
    ["A read-only string parameter", "std::string_view", "cpp-strings", "No copy, and it accepts literals."],
    ["A value that may be missing", "std::optional", "optional-variant", "No magic -1 or null."],
    ["Lock a mutex", "std::scoped_lock", "threads-mutex", "Unlocks on every path out of the block."],
    ["Read text safely in C", "fgets + strtol", "c-strings", "Bounded, and conversion errors are detectable."],
  ],
  footnote: "C examples compile as C17 and C++ examples as C++23 with GCC, with -Wall -Wextra. Entries that need C++20 or C++23 are labeled. For microcontroller specifics, see meh.Embedded.",
  more: [
    ["Learn C++", "https://www.learncpp.com/", "Free, complete C++ course."],
    ["Beej's Guide to C", "https://beej.us/guide/bgc/", "Free, friendly C book."],
    ["cppreference", "https://en.cppreference.com/", "Every part of C and C++, with examples."],
    ["C++ Core Guidelines", "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines", "Good habits, from the language's designers."],
  ],
};
window.ENTRIES = [];

window.GUIDE = {
  id: "rust", name: "Rust", lang: "rust",
  intro: "Fast like C, but the compiler catches memory mistakes.",
  groups: [
    { name: "Basics", categories: ["Basics"] },
    { name: "Data", categories: ["Data"] },
    { name: "Going further", categories: ["Going further"] },
    { name: "Tools", categories: ["Tools"] },
  ],
  picks: [
    ["Let a function read a value", "&T (borrow)", "rust-ownership", "The caller keeps it."],
    ["A list that grows", "Vec<T>", "rust-collections", "Take &[T] as a function's input."],
    ["Text you build or keep", "String", "rust-strings", "Take &str as a function's input."],
    ["One of several kinds of thing", "enum + match", "rust-structs-enums", "The compiler checks that you covered every case."],
    ["Something that may be missing", "Option<T>", "rust-errors", "Rust has no null."],
    ["Something that can fail", "Result<T, E> and ?", "rust-errors", "? passes the error up."],
    ["Share data between threads", "Arc<Mutex<T>>", "rust-concurrency", "Arc shares it, Mutex locks it."],
  ],
  footnote: "Written for Rust 1.97, 2024 edition. Examples were compiled with warnings treated as errors.",
  more: [
    ["The Rust Book", "https://doc.rust-lang.org/book/", "The official book, free. Start here."],
    ["Rust by Example", "https://doc.rust-lang.org/rust-by-example/", "Learn from small programs you can change."],
    ["Rustlings", "https://rustlings.rust-lang.org/", "Small exercises to fix."],
    ["Standard library", "https://doc.rust-lang.org/std/", "Every type and function."],
  ],
};
window.ENTRIES = [];

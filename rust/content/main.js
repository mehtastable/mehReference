ENTRIES.push(
{ id: "rust-basics", title: "Variables, Types & Printing", cat: "Basics", tags: ["let", "mut", "const", "println", "format", "cast", "as", "tuple", "integer", "float"],
  sum: "Variables don't change unless you write mut.",
  syn: [
    ["let x = 5;", "Fixed. The type is worked out."],
    ["let mut x = 5;", "Can change."],
    ["let x: u8 = 200;", "State the type."],
    ["const MAX: usize = 100;", "Known when compiling."],
    ["i32 i64 u8 usize f64 bool char", "Common types. usize is for positions and sizes.", "text"],
    ["x as f64", "Convert numbers. Can cut off silently."],
    ["let (a, b) = (1, 2.5);", "Tuple, taken apart."],
    ["println!(\"{x} {}\", y)", "Print. Names can go inside the braces."],
    ["{:.2} {:>8} {:08.3} {:x} {:?}", "2 decimals; right-align; zeros in front; hex; debug form."],
    ["dbg!(x)", "Print a value with its line number, for debugging."],
    ["fn area(w: f64, h: f64) -> f64 { w * h }", "Function. The last line without ; is the result."],
  ],
  code: String.raw`const LIMIT: f64 = 3.3;

fn main() {
    let raw: u16 = 612;
    let volts = raw as f64 * LIMIT / 1023.0;
    println!("{raw} -> {volts:.2} V");
    println!("[{:>8.1}] [{:<6}] [{:04}] [{:#x}]", volts, "ok", 42, 255);

    let x = "5";
    let x: i32 = x.parse().unwrap(); // shadowing: the same name, a new variable
    println!("{}", x + 1);
    println!("{:?}", (1, 2.5, 'c', "text"));
    println!("{:?} {}", 250u8.checked_add(10), 250u8.wrapping_add(10));
}`,
  gotchas: ["Whole numbers that get too big stop a debug build and wrap around in a release build. Use checked_add or wrapping_add to choose.", "300 as u8 gives 44 without a warning at run time. u8::try_from(300) gives an error instead."],
  docs: [["Data types", "https://doc.rust-lang.org/book/ch03-02-data-types.html"], ["Formatting", "https://doc.rust-lang.org/std/fmt/"]], see: ["rust-control", "rust-strings"] },
{ id: "rust-control", title: "if, match & Loops", cat: "Basics", tags: ["if let", "let else", "while", "for", "loop", "break", "continue", "range", "enumerate", "pattern"],
  sum: "if and match give back values, so you can assign them.",
  syn: [
    ["let s = if x > 0 { \"+\" } else { \"-\" };", "if as a value."],
    ["match x { 0 => a, 1..=9 => b, _ => c }", "First pattern that fits. _ is anything else."],
    ["n if n % 2 == 0 => ...", "A match arm with an extra condition."],
    ["if let Some(v) = maybe { }", "Only when there's a value."],
    ["let Some(v) = maybe else { return };", "Or leave early."],
    ["for x in &list { }", "Each item, without using the list up."],
    ["for (i, x) in list.iter().enumerate() { }", "With its position."],
    ["for i in (0..10).rev().step_by(2) { }", "9, 7, 5, 3, 1."],
    ["let n = loop { break 5; };", "Repeat until break, which can carry a value."],
    ["'outer: for ... { break 'outer; }", "Leave an outer loop."],
  ],
  code: String.raw`fn size(n: i32) -> &'static str {
    match n {
        i32::MIN..0 => "negative",
        0 => "zero",
        1 | 2 | 3 => "small",
        n if n % 2 == 0 => "even",
        _ => "odd",
    }
}

fn main() {
    for n in [-4, 0, 2, 10, 11] {
        print!("{} ", size(n));
    }
    println!();

    let mut n = 27;
    let mut steps = 0;
    while n != 1 {
        n = if n % 2 == 0 { n / 2 } else { 3 * n + 1 };
        steps += 1;
    }
    println!("{steps} steps");

    if let Ok(port) = "8080".parse::<u16>() {
        println!("port {port}");
    }
}`,
  gotchas: ["match must cover every possible value, or it won't compile.", "0..5 leaves out 5. 0..=5 includes it."],
  docs: [["Control flow", "https://doc.rust-lang.org/book/ch03-05-control-flow.html"], ["match", "https://doc.rust-lang.org/book/ch06-02-match.html"]], see: ["rust-structs-enums"] },
{ id: "rust-ownership", title: "Ownership & Borrowing", cat: "Basics", tags: ["move", "borrow", "reference", "clone", "lifetime", "box", "rc", "borrow checker", "memory"],
  sum: "Every value has one owner. Others can borrow it: many readers, or one writer, never both.",
  syn: [
    ["let b = a;", "Moves a String, Vec or Box: a can't be used anymore. Numbers are copied."],
    ["let b = a.clone();", "A real copy."],
    ["fn f(s: &str)", "Borrow to read."],
    ["fn f(v: &mut Vec<i32>)", "Borrow to change. Call with f(&mut v)."],
    ["fn f(s: String)", "Take it over."],
    ["fn longest<'a>(a: &'a str, b: &'a str) -> &'a str", "Lifetime: the result lives as long as the inputs."],
    ["Box::new(x)", "Put it on the heap, one owner."],
    ["Rc::new(x), Rc::clone(&r)", "Several owners, one thread. Arc for many threads."],
    ["RefCell::new(x)", "Checks the borrowing rules at run time instead."],
    ["std::mem::take(&mut v)", "Take the value and leave an empty one."],
  ],
  code: String.raw`fn total(list: &[i32]) -> i32 {
    list.iter().sum()
}

fn double(list: &mut [i32]) {
    for x in list {
        *x *= 2;
    }
}

fn longest<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() >= b.len() { a } else { b }
}

fn main() {
    let mut v = vec![1, 2, 3];
    double(&mut v);
    println!("{} {v:?}", total(&v)); // v is still ours

    let a = String::from("spark");
    let b = a.clone();
    let c = a; // a has moved into c
    println!("{b} {c} {}", longest(&b, "io"));
}`,
  gotchas: ["'borrow of moved value': pass &x instead of x, or clone it.", "'cannot borrow as mutable because it is also borrowed as immutable': finish reading before you change it. Often moving one line is enough.", "Don't fight for a clever borrow while learning. clone() is fine until it shows up as slow."],
  docs: [["What is ownership?", "https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html"], ["Lifetimes", "https://doc.rust-lang.org/book/ch10-03-lifetime-syntax.html"], ["Smart pointers", "https://doc.rust-lang.org/book/ch15-00-smart-pointers.html"]], see: ["rust-collections", "rust-concurrency"] },
{ id: "rust-structs-enums", title: "Structs & Enums", cat: "Data", tags: ["struct", "enum", "impl", "derive", "method", "self", "debug", "default"],
  sum: "A struct groups fields. An enum is one of several choices, each with its own data.",
  syn: [
    ["struct Lap { driver: String, time: f64 }", "Fields."],
    ["Lap { driver: name, time: 61.2 }", "Make one."],
    ["Lap { time: 60.9, ..old }", "Take the other fields from old."],
    ["impl Lap { fn new() -> Self { } }", "Called as Lap::new()."],
    ["fn show(&self)  /  fn reset(&mut self)", "Methods that read; that change."],
    ["enum Shape { Dot, Circle(f64), Box { w: f64, h: f64 } }", "Choices, with data."],
    ["#[derive(Debug, Clone, PartialEq, Default)]", "Print with {:?}, copy, compare, default values."],
    ["matches!(s, Shape::Circle(_))", "Yes or no."],
  ],
  code: String.raw`#[derive(Debug, Clone, PartialEq)]
enum Shape {
    Circle(f64),
    Rect { w: f64, h: f64 },
}

impl Shape {
    fn area(&self) -> f64 {
        match self {
            Shape::Circle(r) => std::f64::consts::PI * r * r,
            Shape::Rect { w, h } => w * h,
        }
    }
}

#[derive(Debug, Default)]
struct Settings {
    name: String,
    baud: u32,
    verbose: bool,
}

fn main() {
    for s in [Shape::Circle(1.0), Shape::Rect { w: 2.0, h: 3.5 }] {
        println!("{s:?} {:.2}", s.area());
    }
    let s = Settings { baud: 9600, ..Default::default() };
    println!("{s:?} {} {} {}", s.name.is_empty(), s.baud, s.verbose);
}`,
  gotchas: ["Fields and functions are private outside their module unless you add pub.", "{:?} needs #[derive(Debug)]. {:#?} prints it over several lines."],
  docs: [["Structs", "https://doc.rust-lang.org/book/ch05-00-structs.html"], ["Enums", "https://doc.rust-lang.org/book/ch06-00-enums.html"]], see: ["rust-traits", "rust-control"] },
{ id: "rust-collections", title: "Vec, HashMap & HashSet", cat: "Data", tags: ["vector", "array", "slice", "push", "sort", "dictionary", "entry", "btreemap", "vecdeque", "list"],
  sum: "Lists, lookups by key, and unique items.",
  syn: [
    ["let mut v = vec![3, 1, 2];", "List. vec![0; 10] is ten zeros."],
    ["v.push(4), v.pop(), v.insert(0, 9), v.remove(1)", "Add to the end, take from it, insert, remove."],
    ["v[0], v.get(9)", "get gives an Option instead of stopping the program."],
    ["v.first(), v.last(), v.len(), v.is_empty()", "Ends and size."],
    ["&v[1..3]", "Slice: items 1 and 2."],
    ["v.sort(); v.sort_by_key(|x| x.age)", "Sort."],
    ["v.sort_by(|a, b| b.total_cmp(a))", "Decimals, largest first."],
    ["v.retain(|x| *x > 0)", "Keep only some."],
    ["let mut m = HashMap::new(); m.insert(k, v);", "Lookup by key."],
    ["m.get(\"a\"), m.contains_key(\"a\"), m.remove(\"a\")", "Read, test, remove."],
    ["*m.entry(k).or_insert(0) += 1;", "Count things."],
    ["HashSet, BTreeMap, VecDeque", "Unique items; sorted keys; add and remove at both ends.", "text"],
  ],
  code: String.raw`use std::collections::{BTreeMap, HashSet};

fn main() {
    let mut times: Vec<f64> = vec![61.2, 60.9, 63.0];
    times.push(59.8);
    times.sort_by(|a, b| a.total_cmp(b));
    println!("{times:?} best {:?}", times.first());
    println!("{:?} {:?}", &times[1..3], times.get(10));

    let mut count = BTreeMap::new(); // like HashMap, but sorted by key
    for word in "red blue red green blue red".split(' ') {
        *count.entry(word).or_insert(0) += 1;
    }
    println!("{count:?}");

    let unique: HashSet<_> = [1, 2, 2, 3].into_iter().collect();
    println!("{}", unique.len());
}`,
  gotchas: ["f64 has no plain sort(), because of NaN. Use total_cmp.", "A HashMap's order is random and changes on every run. Use BTreeMap for sorted output."],
  docs: [["Common collections", "https://doc.rust-lang.org/book/ch08-00-common-collections.html"], ["std::collections: which to use", "https://doc.rust-lang.org/std/collections/"]], see: ["rust-iterators"] },
{ id: "rust-strings", title: "String & &str", cat: "Data", tags: ["text", "format", "split", "replace", "trim", "parse", "chars", "utf-8", "concat"],
  sum: "String owns text and can grow. &str is a view of text that lives somewhere else.",
  syn: [
    ["String::from(\"hi\"), \"hi\".to_string()", "Make a String."],
    ["&s", "Pass a String where &str is wanted."],
    ["format!(\"{a}-{b}\")", "Join into a new String."],
    ["s.push_str(\"x\"), s.push('y')", "Add to the end."],
    ["s.len(), s.chars().count()", "Bytes; characters."],
    ["s.trim(), s.to_uppercase(), s.replace(\"a\", \"b\")", "Clean and change."],
    ["s.contains(\"x\"), s.starts_with(\"x\"), s.find(\"x\")", "Search."],
    ["s.split(',').collect::<Vec<_>>()", "Cut into a list."],
    ["s.lines(), s.split_whitespace()", "By line; by word."],
    ["\"42\".parse::<i32>()", "To a number. Gives a Result."],
    ["list.join(\", \")", "Glue a list together."],
  ],
  code: String.raw`fn main() {
    let line = "  temp=21.5; fan=on ";
    for pair in line.trim().split(';') {
        if let Some((key, value)) = pair.trim().split_once('=') {
            println!("{key:<5}{value}");
        }
    }

    let mut s = String::from("h\u{e9}llo");
    s.push('!');
    println!("{s} {} bytes, {} characters", s.len(), s.chars().count());
    println!("{}", s.chars().rev().collect::<String>());
    println!("{:?} {:?}", "42".parse::<i32>(), "4x".parse::<i32>().is_err());
    println!("{}", ["a", "b"].join(", "));
}`,
  gotchas: ["s[0] doesn't compile, because a character can take several bytes. Use s.chars().nth(0).", "&s[0..1] stops the program if it cuts a character in half."],
  docs: [["Strings", "https://doc.rust-lang.org/book/ch08-02-strings.html"], ["str methods", "https://doc.rust-lang.org/std/primitive.str.html"]], see: ["rust-collections"] },
{ id: "rust-errors", title: "Option, Result & Errors", cat: "Data", tags: ["unwrap", "expect", "question mark", "panic", "null", "exception", "anyhow", "thiserror", "ok_or", "map_err"],
  sum: "No exceptions and no null. A value that may be missing is an Option; a step that can fail gives a Result.",
  syn: [
    ["Some(x), None", "The two kinds of Option.", "text"],
    ["Ok(x), Err(e)", "The two kinds of Result.", "text"],
    ["let x = step()?;", "Take the value, or return the error to the caller."],
    ["x.unwrap_or(0), x.unwrap_or_default()", "Use this instead."],
    ["x.unwrap(), x.expect(\"why\")", "Take it or stop the program. For tests and quick scripts."],
    ["opt.ok_or(\"missing\")?", "Option to Result."],
    ["r.map_err(|e| ...)", "Change the error."],
    ["fn main() -> Result<(), Box<dyn Error>>", "Lets you use ? in main, with any error."],
    ["panic!(\"broken\")", "Stop. For bugs, not for bad input."],
    ["anyhow, thiserror", "Popular crates: easy errors in programs; your own error types in libraries.", "text"],
  ],
  code: String.raw`use std::fmt;

#[derive(Debug)]
enum BadLine {
    Missing,
    NotANumber(std::num::ParseFloatError),
}

impl fmt::Display for BadLine {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            BadLine::Missing => write!(f, "no value"),
            BadLine::NotANumber(e) => write!(f, "not a number ({e})"),
        }
    }
}

fn reading(line: &str) -> Result<f64, BadLine> {
    let (_, value) = line.split_once('=').ok_or(BadLine::Missing)?;
    value.trim().parse().map_err(BadLine::NotANumber)
}

fn main() {
    for line in ["temp = 21.5", "temp", "temp = warm"] {
        match reading(line) {
            Ok(t) => println!("{t}"),
            Err(e) => println!("{line:?}: {e}"),
        }
    }
    println!("{}", reading("oops").unwrap_or(0.0));
}`,
  gotchas: ["? only works in a function that returns a Result or an Option.", "Every unwrap() is a place your program can crash. Search for them before you ship."],
  docs: [["Error handling", "https://doc.rust-lang.org/book/ch09-00-error-handling.html"], ["anyhow", "https://docs.rs/anyhow"], ["thiserror", "https://docs.rs/thiserror"]], see: ["rust-files"] },
{ id: "rust-traits", title: "Traits & Generics", cat: "Going further", tags: ["trait", "generic", "impl trait", "dyn", "interface", "where", "operator overloading", "from", "into", "display"],
  sum: "A trait is a list of things a type can do. Generics work for every type that has them.",
  syn: [
    ["trait Area { fn area(&self) -> f64; }", "Define."],
    ["impl Area for Square { ... }", "Give it to a type."],
    ["fn show(x: &impl Area)", "Any type with Area."],
    ["fn max<T: PartialOrd + Copy>(a: T, b: T) -> T", "Generic, with what T must be able to do."],
    ["where T: Display + Clone", "The same, for long lists."],
    ["Vec<Box<dyn Area>>", "A list of different types, chosen while running."],
    ["impl From<i32> for Id", "Gives you Id::from(5) and 5.into()."],
    ["impl Add for Point", "Makes + work."],
    ["impl Display for Point", "Makes {} work."],
    ["impl Drop for File", "Runs when the value goes away."],
  ],
  code: String.raw`use std::fmt::Display;
use std::ops::Add;

trait Area {
    fn area(&self) -> f64;
    fn describe(&self) -> String {
        format!("area {:.1}", self.area()) // default; types can replace it
    }
}
struct Square(f64);
struct Circle(f64);
impl Area for Square {
    fn area(&self) -> f64 {
        self.0 * self.0
    }
}
impl Area for Circle {
    fn area(&self) -> f64 {
        3.14159 * self.0 * self.0
    }
}

#[derive(Debug, Clone, Copy, PartialEq)]
struct Point(i32, i32);
impl Add for Point {
    type Output = Point;
    fn add(self, o: Point) -> Point {
        Point(self.0 + o.0, self.1 + o.1)
    }
}

fn largest<T: PartialOrd + Copy + Display>(items: &[T]) -> Option<T> {
    let mut it = items.iter().copied();
    let first = it.next()?;
    Some(it.fold(first, |a, b| if b > a { b } else { a }))
}

fn main() {
    let shapes: Vec<Box<dyn Area>> = vec![Box::new(Square(2.0)), Box::new(Circle(1.0))];
    for s in &shapes {
        println!("{}", s.describe());
    }
    println!("{:?}", Point(1, 2) + Point(3, 4));
    println!("{:?} {:?}", largest(&[3, 9, 4]), largest(&["b", "a"]));
}`,
  gotchas: ["You can only give a trait to a type if you wrote one of the two.", "Methods from a trait only work where the trait is imported with use."],
  docs: [["Traits", "https://doc.rust-lang.org/book/ch10-02-traits.html"], ["Generics", "https://doc.rust-lang.org/book/ch10-01-syntax.html"]], see: ["rust-structs-enums"] },
{ id: "rust-iterators", title: "Iterators & Closures", cat: "Going further", tags: ["map", "filter", "collect", "sum", "fold", "zip", "lambda", "chunks", "windows", "any", "all"],
  sum: "Chain steps on a list. Nothing runs until the last step asks for results.",
  syn: [
    ["|x| x + 1", "Closure: a small function without a name."],
    ["v.iter(), v.iter_mut(), v.into_iter()", "Read; change; use up."],
    [".map(|x| x * 2)", "Change each."],
    [".filter(|x| **x > 0)", "Keep some."],
    [".sum::<i32>(), .count(), .max(), .min()", "Finish with one answer."],
    [".collect::<Vec<_>>()", "Finish with a list. Also String, HashMap."],
    [".any(|x| ...), .all(|x| ...), .find(|x| ...)", "Test and search."],
    [".enumerate(), .zip(other), .take(3), .skip(1)", "Number, pair up, first few, skip."],
    [".fold(0, |total, x| total + x)", "Build up an answer."],
    [".max_by(|a, b| a.total_cmp(b))", "Largest decimal."],
    ["v.windows(2), v.chunks(3)", "Neighbors; groups of three."],
  ],
  code: String.raw`fn main() {
    let laps = [("Ana", 61.2), ("Ben", 63.9), ("Ana", 60.9), ("Cy", 62.4)];

    let ana: Vec<f64> = laps.iter().filter(|(who, _)| *who == "Ana").map(|(_, t)| *t).collect();
    println!("{ana:?} mean {:.2}", ana.iter().sum::<f64>() / ana.len() as f64);

    let best = laps.iter().min_by(|a, b| a.1.total_cmp(&b.1));
    println!("{best:?}");

    let v = [1, 4, 9, 16];
    println!("{:?}", v.windows(2).map(|w| w[1] - w[0]).collect::<Vec<_>>());

    let limit = 5;
    println!("{}", v.iter().filter(|x| **x > limit).count()); // closures can see limit

    let parsed: Result<Vec<i32>, _> = "1 2 x".split(' ').map(str::parse::<i32>).collect();
    println!("{}", parsed.is_err()); // one bad item makes the whole result an error
}`,
  gotchas: ["If you forget the last step (collect, sum, for_each), nothing happens. The compiler warns you.", "In a thread or a returned closure, write move |x| so it takes what it uses with it."],
  docs: [["Iterators", "https://doc.rust-lang.org/book/ch13-02-iterators.html"], ["Iterator: every method", "https://doc.rust-lang.org/std/iter/trait.Iterator.html"]], see: ["rust-collections"] },
{ id: "rust-files", title: "Files, Arguments & Input", cat: "Going further", tags: ["read", "write", "stdin", "args", "path", "bufreader", "env", "json", "serde", "clap"],
  sum: "Every file operation gives a Result, so add ? and let main return one.",
  syn: [
    ["fs::read_to_string(\"a.txt\")?", "Whole file as text."],
    ["fs::write(\"a.txt\", text)?", "Write, replacing what was there."],
    ["BufReader::new(File::open(p)?).lines()", "Line by line, for large files."],
    ["OpenOptions::new().append(true).create(true).open(p)?", "Add to the end."],
    ["writeln!(file, \"{x}\")?", "Print into a file."],
    ["fs::create_dir_all(\"a/b\")?, fs::remove_file(p)?", "Make folders; delete a file."],
    ["Path::new(\"a\").join(\"b.txt\")", "Build a path."],
    ["std::env::args().nth(1)", "First command-line argument."],
    ["std::env::var(\"HOME\")", "Environment variable."],
    ["io::stdin().read_line(&mut s)?", "Read what the user types. Then trim()."],
    ["clap, serde + serde_json, csv", "Popular crates: arguments, JSON, CSV.", "text"],
  ],
  code: String.raw`use std::fs::{self, File, OpenOptions};
use std::io::{BufRead, BufReader, Write};

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let path = std::env::temp_dir().join("rust_demo.csv");
    fs::write(&path, "day,temp\nMon,18.5\nTue,22.0\n")?;

    let mut f = OpenOptions::new().append(true).open(&path)?;
    writeln!(f, "Wed,26.5")?;

    let mut total = 0.0;
    let mut n = 0;
    for line in BufReader::new(File::open(&path)?).lines().skip(1) {
        let line = line?;
        let temp: f64 = line.split(',').nth(1).ok_or("bad line")?.parse()?;
        total += temp;
        n += 1;
    }
    println!("{n} rows, mean {:.1}", total / n as f64);

    fs::remove_file(&path)?;
    println!("{}", fs::read_to_string(&path).is_err());
    Ok(())
}`,
  gotchas: ["read_line keeps the line break at the end. trim() it before you parse.", "The csv crate handles quotes and commas inside fields. split(',') doesn't."],
  docs: [["std::fs", "https://doc.rust-lang.org/std/fs/"], ["serde", "https://serde.rs/"], ["clap", "https://docs.rs/clap"]], see: ["rust-errors"] },
{ id: "rust-concurrency", title: "Threads, Channels & async", cat: "Going further", tags: ["thread", "spawn", "mutex", "arc", "mpsc", "scope", "tokio", "await", "rayon", "atomic", "parallel"],
  sum: "The compiler won't let two threads change the same data without a lock.",
  syn: [
    ["let h = thread::spawn(move || work());", "Start a thread."],
    ["h.join().unwrap()", "Wait for it and get its result."],
    ["thread::scope(|s| { s.spawn(|| ...); })", "Threads that can borrow local data. Waits for them all."],
    ["let (tx, rx) = mpsc::channel();", "Send values between threads."],
    ["Arc::new(Mutex::new(0))", "Shared data with a lock."],
    ["*m.lock().unwrap() += 1;", "Lock, change, unlock at the end of the line."],
    ["AtomicU32, .fetch_add(1, Ordering::Relaxed)", "A shared counter without a lock."],
    ["v.par_iter().map(f).sum()", "rayon crate: use every core with one word."],
    ["async fn get() { x.await }", "For many network calls. Needs a runtime such as tokio."],
  ],
  code: String.raw`use std::sync::{Arc, Mutex, mpsc};
use std::thread;

fn main() {
    let data = vec![1, 2, 3, 4, 5, 6];
    let total: i32 = thread::scope(|s| {
        let parts: Vec<_> = data.chunks(3).map(|c| s.spawn(move || c.iter().sum::<i32>())).collect();
        parts.into_iter().map(|h| h.join().unwrap()).sum()
    });
    println!("{total}");

    let hits = Arc::new(Mutex::new(0));
    let threads: Vec<_> = (0..4)
        .map(|_| {
            let hits = Arc::clone(&hits);
            thread::spawn(move || {
                for _ in 0..1000 {
                    *hits.lock().unwrap() += 1;
                }
            })
        })
        .collect();
    for t in threads {
        t.join().unwrap();
    }
    println!("{}", hits.lock().unwrap());

    let (tx, rx) = mpsc::channel();
    thread::spawn(move || {
        for i in 1..=3 {
            tx.send(i * 10).unwrap();
        }
    });
    println!("{:?}", rx.iter().collect::<Vec<i32>>());
}`,
  gotchas: ["rx.iter() ends only when every tx is gone. A leftover copy of tx makes it wait forever.", "Two locks taken in a different order can freeze both threads. Always take them in the same order."],
  docs: [["Fearless concurrency", "https://doc.rust-lang.org/book/ch16-00-concurrency.html"], ["rayon", "https://docs.rs/rayon"], ["Tokio tutorial", "https://tokio.rs/tokio/tutorial"]], see: ["rust-ownership"] },
{ id: "rust-cargo", title: "Cargo & Tools", cat: "Tools", tags: ["build", "run", "test", "crate", "dependency", "clippy", "rustfmt", "rustup", "toml", "module", "release"], lang: "bash",
  sum: "Cargo builds, tests and downloads packages, which Rust calls crates.",
  syn: [
    ["cargo new app", "New project. Add --lib for a library."],
    ["cargo run -- arg1", "Build and run, with arguments."],
    ["cargo build --release", "Fast version, in target/release/."],
    ["cargo check", "Look for errors without building. Quick."],
    ["cargo test", "Run the tests. cargo test name runs some."],
    ["cargo add serde --features derive", "Add a crate."],
    ["cargo clippy", "Advice on better code."],
    ["cargo fmt", "Fix the layout."],
    ["cargo doc --open", "Documentation of your code and its crates."],
    ["cargo update", "Newer versions of the crates, within the limits you set."],
    ["rustup update", "Update Rust itself."],
    ["rustc --explain E0382", "Explain an error code."],
  ],
  code: String.raw`# Cargo.toml
# [package]
# name = "app"
# version = "0.1.0"
# edition = "2024"
#
# [dependencies]
# serde = { version = "1", features = ["derive"] }

# src/lib.rs, with a test next to the code:
# pub fn double(x: i32) -> i32 { x * 2 }
#
# #[cfg(test)]
# mod tests {
#     use super::*;
#     #[test]
#     fn doubles() { assert_eq!(double(4), 8); }
# }

cargo new app && cd app
cargo add rand
cargo clippy && cargo test && cargo build --release`,
  norun: "It needs a network connection.",
  gotchas: ["The plain build is slow on purpose, so you can debug it. Measure speed with --release.", "Commit Cargo.lock for a program, so everyone builds with the same versions."],
  docs: [["The Cargo Book", "https://doc.rust-lang.org/cargo/"], ["crates.io", "https://crates.io/"], ["Clippy", "https://doc.rust-lang.org/clippy/"]] });

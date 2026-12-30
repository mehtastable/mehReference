ENTRIES.push(
{ id: "f-basics", title: "Program, Variables & Math", cat: "Basics", tags: ["integer", "real", "double precision", "real64", "parameter", "kind", "constant", "complex", "logical", "implicit none"],
  sum: "Declare everything at the top. Fortran ignores capitals.",
  syn: [
    ["implicit none", "First line of every program and module."],
    ["integer :: n = 5", "Whole number."],
    ["use, intrinsic :: iso_fortran_env, only: real64, int64", "Names for precise types."],
    ["real(real64) :: x", "Decimal with about 15 digits."],
    ["1.5_real64  or  1.5d0", "Write constants in the same precision."],
    ["real, parameter :: g = 9.81", "Constant."],
    ["character(len=20) :: name", "Text, padded with spaces."],
    ["logical :: ok = .true.", "True or false."],
    ["+ - * / **", "** is power."],
    ["mod(a, b), modulo(a, b), abs(x), sqrt(x), exp(x), log(x)", "mod keeps the sign of a, modulo the sign of b. log is natural."],
    ["real(n), int(x), nint(x), floor(x)", "Convert; int cuts off, nint rounds."],
    ["&", "At the end of a line: it continues on the next."],
  ],
  code: String.raw`program basics
    use, intrinsic :: iso_fortran_env, only: real64
    implicit none
    real(real64), parameter :: pi = acos(-1.0_real64)
    real :: single
    real(real64) :: right, wrong
    integer :: n

    single = 0.1
    right = 0.1_real64
    wrong = 0.1                 ! only 7 good digits
    print *, single
    print *, right
    print *, wrong
    print '(f0.10)', pi

    n = 7
    print *, n / 2, real(n) / 2, mod(-7, 3), modulo(-7, 3)
    print *, int(2.7), nint(2.7), 2**10
end program basics`,
  gotchas: ["x = 0.1 loses digits even when x is real64, because 0.1 itself is single. Write 0.1_real64.", "1/2 is 0. Write 1.0/2.0.", "integer :: n = 0 inside a function keeps its value between calls, like static in C. Set it on its own line instead."],
  docs: [["Fortran-lang: variables", "https://fortran-lang.org/learn/quickstart/variables/"], ["Fortran-lang: precision", "https://fortran-lang.org/learn/best_practices/floating_point/"]], see: ["f-control", "f-io"] },
{ id: "f-control", title: "if, select & do", cat: "Basics", tags: ["loop", "while", "case", "exit", "cycle", "do concurrent", "else if", "logical"],
  sum: "Blocks close with end if, end select and end do.",
  syn: [
    ["if (x > 0) then ... else if (...) then ... else ... end if", "Choose."],
    ["if (x > 0) print *, 'yes'", "One line, no then."],
    ["== /= < <= > >=", "Compare. Old code: .eq. .ne. .lt. .le. .gt. .ge."],
    [".and. .or. .not. .eqv.", "Combine. .eqv. compares two logicals."],
    ["select case (n); case (1); case (2:9); case default; end select", "By value or range."],
    ["do i = 1, n ... end do", "Includes n. do i = n, 1, -1 counts down."],
    ["do while (x > 0) ... end do", "While true."],
    ["exit, cycle", "Leave the loop; next round."],
    ["outer: do ... exit outer", "Name a loop to leave it from inside another."],
    ["do concurrent (i = 1:n)", "Rounds in any order, so the compiler may run them in parallel."],
  ],
  code: String.raw`program control
    implicit none
    integer :: i, j, n

    do i = 1, 4
        select case (i * i)
        case (1)
            print '(a)', "one"
        case (2:9)
            print '(a)', "up to nine"
        case default
            print '(a)', "more"
        end select
    end do

    n = 27
    i = 0
    do while (n /= 1)
        if (mod(n, 2) == 0) then
            n = n / 2
        else
            n = 3 * n + 1
        end if
        i = i + 1
    end do
    print '(i0, a)', i, " steps"

    search: do i = 2, 50
        do j = 2, 50
            if (i * j == 91) exit search
        end do
    end do search
    print '(i0, a, i0)', i, " x ", j
end program control`,
  gotchas: ["Fortran doesn't promise to skip the second half of an .and. test. if (i <= n .and. a(i) > 0) can read past the end of a. Use two ifs.", "After a loop that ran to the end, i is n + 1."],
  docs: [["Fortran-lang: control flow", "https://fortran-lang.org/learn/quickstart/operators_control_flow/"], ["Fortran Wiki", "https://fortranwiki.org/fortran/show/HomePage"]], see: ["f-arrays"] },
{ id: "f-arrays", title: "Arrays", cat: "Basics", tags: ["allocatable", "matrix", "matmul", "sum", "maxval", "reshape", "where", "slice", "column major", "dimension", "transpose"],
  sum: "Whole-array math without loops. Positions start at 1, and columns are stored together.",
  syn: [
    ["real :: a(3), m(2, 3)", "Fixed size: 2 rows, 3 columns."],
    ["real, allocatable :: a(:)", "Size decided later."],
    ["allocate(a(n)), deallocate(a)", "Make and free. It's also freed at the end of the procedure."],
    ["a = [1.0, 2.0, 3.0]", "Fill. An allocatable array gets the right size by itself."],
    ["a = [(i**2, i = 1, 5)]", "Fill by formula."],
    ["m = reshape([1, 2, 3, 4, 5, 6], [2, 3])", "Fills column by column."],
    ["a(2:3), a(::2), m(1, :), m(:, 2)", "Part; every second; row; column."],
    ["a * 2, a + b, sin(a)", "Item by item."],
    ["matmul(a, b), dot_product(x, y), transpose(m)", "Matrix math. * isn't matrix multiplication."],
    ["sum(a), maxval(a), maxloc(a), count(a > 0), any(a > 5)", "One answer. sum(m, dim=1) adds each column."],
    ["pack(a, a > 0)", "Only the values that pass."],
    ["where (a < 0) a = 0", "Change only some."],
    ["size(a), shape(m), lbound(a), ubound(a)", "Sizes and limits."],
  ],
  code: String.raw`program arrays
    implicit none
    real, allocatable :: a(:)
    integer :: m(2, 3), i

    a = [(real(i) * 1.5, i = 1, 4)]
    a = [a, 10.0]
    print '(*(f6.1))', a
    print '(a, f0.1, a, i0)', "max ", maxval(a), " at ", maxloc(a)
    print '(*(f6.1))', pack(a, a > 4)
    where (a > 5) a = 0
    print '(*(f6.1))', a

    m = reshape([1, 2, 3, 4, 5, 6], [2, 3])
    do i = 1, 2
        print '(*(i4))', m(i, :)
    end do
    print '(a, *(i4))', "column sums", sum(m, dim=1)
    print '(a, *(i4))', "m x v", matmul(m, [1, 0, 2])
end program arrays`,
  gotchas: ["Put the first index in the innermost loop: do j, do i, m(i, j). The other way can be many times slower on large arrays.", "Out-of-range positions aren't checked. Build with -fcheck=all while testing.", "maxloc gives an array. Use maxloc(a, dim=1) to get a plain number."],
  docs: [["Fortran-lang: arrays", "https://fortran-lang.org/learn/quickstart/arrays_strings/"], ["Fortran-lang: array intrinsics", "https://fortran-lang.org/learn/intrinsics/array/"]], see: ["f-procedures", "f-build"] },
{ id: "f-io", title: "Read, Write & Formats", cat: "Basics", tags: ["print", "open", "close", "file", "format", "iostat", "read", "write", "csv", "namelist", "input"],
  sum: "* means the default layout. A format in quotes sets your own.",
  syn: [
    ["print *, x  /  write(*, *) x", "Show, default layout."],
    ["read(*, *) a, b", "Read what the user types."],
    ["'(a, i0, f8.2, es12.4)'", "Text; whole number; 8 wide with 2 decimals; scientific."],
    ["'(3f8.2)', '(*(i4))'", "Repeat 3 times; as often as needed."],
    ["x, /", "In a format: a space; a new line."],
    ["open(newunit=u, file='a.txt', status='old', action='read')", "Open. u is the file's number."],
    ["read(u, *, iostat=ios) x", "ios isn't 0 at the end or on a mistake."],
    ["read(u, '(a)') line", "A whole line as text."],
    ["write(u, '(a)') 'hi'", "Write to a file."],
    ["position='append'", "In open: add to the end."],
    ["read(text, *) x  /  write(text, '(i0)') n", "Text to number, and back."],
    ["use iso_fortran_env, only: error_unit", "write(error_unit, *) goes to the error output."],
  ],
  code: String.raw`program files
    implicit none
    integer :: u, ios, n
    real :: temp, total
    character(len=3) :: day
    character(len=10) :: text

    open(newunit=u, file="demo.txt", status="replace", action="write")
    write(u, '(a, 1x, f0.1)') "Mon", 18.5, "Tue", 22.0, "Wed", 26.5
    close(u)

    total = 0
    n = 0
    open(newunit=u, file="demo.txt", status="old", action="read")
    do
        read(u, *, iostat=ios) day, temp
        if (ios /= 0) exit
        print '(a, f8.2, es12.3)', day, temp, temp
        total = total + temp
        n = n + 1
    end do
    close(u, status="delete")
    print '(a, i0, a, f0.2)', "rows ", n, " mean ", total / n

    write(text, '(i0)') 42
    print '(3a)', "[", trim(text), "]"
    read(text, *) n
    print '(i5.5)', n
end program files`,
  gotchas: ["**** in the output means the number didn't fit. Make the field wider, or use i0 or f0.2.", "read(*, *) splits at spaces, commas and slashes. To keep a path or a sentence whole, read it with '(a)'."],
  docs: [["Fortran wiki: file I/O", "https://fortranwiki.org/fortran/show/newunit"], ["Fortran-lang: file I/O", "https://fortran-lang.org/learn/best_practices/file_io/"]], see: ["f-text"] },
{ id: "f-text", title: "Text", cat: "Basics", tags: ["character", "trim", "adjustl", "index", "len", "string", "concatenate", "deferred length", "substring"],
  sum: "Text has a fixed length unless you ask for an allocatable one.",
  syn: [
    ["character(len=:), allocatable :: s", "Text that grows and shrinks."],
    ["a // b", "Join."],
    ["trim(s), adjustl(s)", "Remove spaces at the end; move text to the left."],
    ["len(s), len_trim(s)", "Full length; without spaces at the end."],
    ["s(1:3), s(i:i)", "Part; one character."],
    ["index(s, 'x'), scan(s, ',;'), verify(s, '0123456789')", "Where x starts; first of any of these; first that's none of these. 0 is not found."],
    ["repeat('-', 10)", "Ten dashes."],
    ["iachar(c), achar(65)", "Character to code, and back."],
  ],
  code: String.raw`program text
    implicit none
    character(len=:), allocatable :: line, key, value
    character(len=8) :: fixed
    integer :: at

    line = "baud = 115200"
    at = index(line, "=")
    key = trim(line(1:at-1))
    value = trim(adjustl(line(at+1:)))
    print '(5a)', "[", key, "] [", value, "]"

    fixed = "ok"
    print '(3a, i0, 1x, i0)', "[", fixed, "] ", len(fixed), len_trim(fixed)
    print '(a, l2)', "all digits?", verify(value, "0123456789") == 0
    print '(a)', upper("rpm: ") // repeat("*", 5)

contains

    pure function upper(s) result(t)
        character(len=*), intent(in) :: s
        character(len=len(s)) :: t
        integer :: i
        t = s
        do i = 1, len(s)
            if (s(i:i) >= "a" .and. s(i:i) <= "z") t(i:i) = achar(iachar(s(i:i)) - 32)
        end do
    end function upper

end program text`,
  gotchas: ["Text that's too long for its variable is cut off without a warning.", "s(3) isn't a character of a text variable. Write s(3:3).", "Fortran has no built-in upper-case function. The one above is the usual answer."],
  docs: [["Fortran-lang: strings", "https://fortran-lang.org/learn/quickstart/arrays_strings/"], ["Fortran-lang: character intrinsics", "https://fortran-lang.org/learn/intrinsics/character/"]], see: ["f-io"] },
{ id: "f-procedures", title: "Functions & Subroutines", cat: "Building programs", tags: ["function", "subroutine", "call", "intent", "result", "pure", "elemental", "optional", "recursive", "contains", "argument"],
  sum: "A function gives back one value. A subroutine changes its arguments, and you run it with call.",
  syn: [
    ["function f(x) result(y)", "Set y to give it back."],
    ["subroutine swap(a, b)", "Run with call swap(x, y)."],
    ["intent(in), intent(out), intent(inout)", "Only read; only set; both. Always write one."],
    ["real, intent(in) :: a(:)", "An array of any size."],
    ["integer, optional, intent(in) :: n", "May be left out. Test with present(n)."],
    ["call draw(x, width=5)", "Name an argument."],
    ["pure function", "Promises to change nothing outside."],
    ["elemental function", "Written for one number, works on whole arrays too."],
    ["recursive function", "Can call itself. Older compilers need the word."],
    ["procedure(f), pointer :: p", "Point to a procedure. Or take one as an argument."],
    ["return, stop, error stop 'why'", "Leave early; end the program; end it with an error."],
  ],
  code: String.raw`module tools
    implicit none
contains

    elemental function to_f(c) result(f)
        real, intent(in) :: c
        real :: f
        f = c * 9 / 5 + 32
    end function to_f

    subroutine limits(a, lo, hi)
        real, intent(in) :: a(:)
        real, intent(out) :: lo, hi
        lo = minval(a)
        hi = maxval(a)
    end subroutine limits

    function stars(n) result(s)
        integer, optional, intent(in) :: n
        character(len=:), allocatable :: s
        integer :: k
        k = 1
        if (present(n)) k = n
        s = repeat("*", k)
    end function stars

    pure function square(x) result(y)
        real, intent(in) :: x
        real :: y
        y = x * x
    end function square

    function integrate(f, a, b) result(area)
        interface
            pure function f(x) result(y)
                real, intent(in) :: x
                real :: y
            end function f
        end interface
        real, intent(in) :: a, b
        real :: area
        integer :: i
        integer, parameter :: n = 1000
        area = 0
        do i = 1, n
            area = area + f(a + (i - 0.5) * (b - a) / n)
        end do
        area = area * (b - a) / n
    end function integrate

end module tools

program procedures
    use tools
    implicit none
    real :: lo, hi

    print '(*(f7.1))', to_f([0.0, 25.0, 100.0])     ! one call, whole array
    call limits([3.0, -1.0, 7.0], lo, hi)
    print '(2f6.1)', lo, hi
    print '(a)', stars() // " " // stars(3)
    print '(f0.4)', integrate(square, 0.0, 3.0)      ! a function as an argument
end program procedures`,
  gotchas: ["Without intent(in), a procedure can change your variable, because Fortran passes the variable itself.", "Put procedures in a module or below contains. If they sit alone in a file, the compiler can't check the arguments.", "Don't print inside a function that you call from a print. It can freeze the program."],
  docs: [["Fortran-lang: procedures", "https://fortran-lang.org/learn/quickstart/organising_code/"], ["Fortran-lang: callbacks", "https://fortran-lang.org/learn/best_practices/callbacks/"]], see: ["f-modules"] },
{ id: "f-types", title: "Derived Types & Objects", cat: "Building programs", tags: ["type", "struct", "class", "object", "method", "extends", "procedure", "oop", "%"],
  sum: "Group fields under one name. The % sign picks a field.",
  syn: [
    ["type :: point; real :: x, y = 0; end type", "Define, with a default."],
    ["type(point) :: p", "A variable of that type."],
    ["p = point(1.0, 2.0), p%x", "Make one; pick a field."],
    ["type(point), allocatable :: list(:)", "A list of them. list%x is every x."],
    ["contains; procedure :: move", "Give the type a method."],
    ["subroutine move(self); class(point), intent(inout) :: self", "The method. Call it with call p%move()."],
    ["type, extends(point) :: point3", "Build on another type."],
    ["select type (s); type is (circle)", "Find out which kind it is."],
    ["generic :: operator(+) => add", "Make + work."],
  ],
  code: String.raw`module laps
    implicit none
    type :: lap
        character(len=8) :: driver
        real :: seconds = 0
    contains
        procedure :: speed
    end type lap
contains
    pure function speed(self, meters) result(kmh)
        class(lap), intent(in) :: self
        real, intent(in) :: meters
        real :: kmh
        kmh = meters / self%seconds * 3.6
    end function speed
end module laps

program types
    use laps
    implicit none
    type(lap), allocatable :: all(:)
    integer :: best

    all = [lap("Ana", 61.2), lap("Ben", 63.9), lap("Cy", 60.9)]
    best = minloc(all%seconds, dim=1)
    print '(2a, f0.1)', trim(all(best)%driver), " ", all(best)%seconds
    print '(f0.1, a)', all(best)%speed(1000.0), " km/h"
end program types`,
  gotchas: ["Methods need class(...) for self, not type(...), and the type has to be in a module."],
  docs: [["Fortran-lang: derived types", "https://fortran-lang.org/learn/quickstart/derived_types/"], ["Fortran-lang: object-oriented", "https://fortran-lang.org/learn/oop_features_in_fortran/"]], see: ["f-modules"] },
{ id: "f-modules", title: "Modules", cat: "Building programs", tags: ["use", "only", "private", "public", "import", "mod file", "c", "bind(c)", "iso_c_binding", "python", "f2py"],
  sum: "Put constants, types and procedures in a module, and use it wherever you need them.",
  syn: [
    ["module physics ... contains ... end module", "Define."],
    ["use physics", "Import everything. Goes above implicit none."],
    ["use physics, only: g, fall", "Import some."],
    ["use physics, only: gravity => g", "Under another name."],
    ["private; public :: fall", "Hide everything except these."],
    ["real, protected :: count", "Others can read it but not change it."],
    ["function f(x) bind(c)", "Callable from C. Use c_double and c_int from iso_c_binding."],
    ["python -m numpy.f2py -c -m name file.f90", "Make a Python module from Fortran code."],
  ],
  code: String.raw`module physics
    use, intrinsic :: iso_fortran_env, only: dp => real64
    implicit none
    private
    public :: dp, g, fall_time
    real(dp), parameter :: g = 9.80665_dp
contains
    elemental function fall_time(height) result(t)
        real(dp), intent(in) :: height     !! meters
        real(dp) :: t
        t = sqrt(2 * height / g)
    end function fall_time
end module physics

program main
    use physics, only: dp, fall_time
    implicit none
    print '(*(f8.3))', fall_time([1.0_dp, 10.0_dp, 100.0_dp])
end program main`,
  gotchas: ["Compile the module's file before the files that use it. fpm and CMake work out the order for you.", "The .mod files belong to one compiler and version. Delete and rebuild them after an update."],
  docs: [["Fortran-lang: modules", "https://fortran-lang.org/learn/best_practices/modules_programs/"], ["f2py", "https://numpy.org/doc/stable/f2py/"]], see: ["f-build", "f-procedures"] },
{ id: "f-build", title: "Compile, Debug & fpm", cat: "Tools", tags: ["gfortran", "flags", "openmp", "lapack", "blas", "ifx", "flang", "make", "backtrace", "optimize", "parallel", "coarray"], lang: "bash",
  sum: "Build with checks while you write, and with -O3 when it works.",
  syn: [
    ["gfortran main.f90 -o main", "Compile."],
    ["gfortran -Wall -Wextra -g -fcheck=all -fbacktrace main.f90", "While testing: warnings, array limits, line numbers in crashes."],
    ["gfortran -ffpe-trap=invalid,zero,overflow ...", "Stop at the first NaN or division by zero."],
    ["gfortran -O3 -march=native main.f90", "When it works: fast, for this computer."],
    ["gfortran physics.f90 main.f90 -o main", "Several files, modules first."],
    ["gfortran main.f90 -llapack -lblas", "Linear algebra libraries."],
    ["gfortran -fopenmp main.f90", "Several cores. Loops need !$omp parallel do."],
    ["gfortran -std=legacy old.f", "Old code."],
    ["fpm new app, fpm run, fpm test", "The Fortran package manager: like Cargo or pip."],
    ["ifx, flang, nvfortran", "Other compilers: Intel, LLVM, NVIDIA (for GPUs).", "text"],
  ],
  gotchas: ["-fcheck=all makes a program much slower. Leave it out of the final build.", "-Ofast and -ffast-math change results a little and break tests for NaN."],
  docs: [["gfortran options", "https://gcc.gnu.org/onlinedocs/gfortran/"], ["Fortran Package Manager", "https://fpm.fortran-lang.org/"], ["LAPACK", "https://www.netlib.org/lapack/"]], see: ["f-old"] },
{ id: "f-old", plain: true, title: "Read Old Fortran (.f, FORTRAN 77)", cat: "Tools", tags: ["fortran 77", "f77", "legacy", "common", "goto", "fixed form", "continue", "implicit", "columns", "dimension", "data"], lang: "fortran",
  sum: "What the old spellings mean, and what to write instead.",
  syn: [
    ["C or * in column 1", "Comment. Now: !"],
    ["Code in columns 7 to 72", "The rest of the line is ignored. Now: anywhere."],
    ["Any character in column 6", "This line continues the one before. Now: & at the end."],
    ["No declarations", "Names starting with I to N are integers, all others real. Now: implicit none."],
    ["REAL*8 X, DOUBLE PRECISION X", "Now: real(real64) :: x"],
    ["DO 10 I = 1, N ... 10 CONTINUE", "Now: do i = 1, n ... end do"],
    ["GO TO 20", "Now: exit, cycle, if or select."],
    ["IF (X) 10, 20, 30", "Go to 10, 20 or 30 when X is negative, zero, positive."],
    ["COMMON /BLK/ A, B", "Shared variables, matched by position. Now: a module."],
    ["DIMENSION A(10)", "Now: real :: a(10)"],
    ["DATA X /1.0/", "Starting value. Now: real :: x = 1.0"],
    ["WRITE(6, 100) X ... 100 FORMAT(F8.2)", "6 is the screen, 5 the keyboard. Now: print '(f8.2)', x"],
    [".EQ. .NE. .LT. .LE. .GT. .GE.", "== /= < <= > >="],
  ],
  gotchas: ["If old code works, call it from new code instead of rewriting it. .f and .f90 files can be compiled together.", "A line longer than column 72 is cut off without a warning. -ffixed-line-length-none turns that off.", "COMMON blocks must list the same variables in the same order in every file, and nothing checks it."],
  docs: [["Fortran-lang: modernizing", "https://fortran-lang.org/learn/"], ["Fortran wiki: modernizing old Fortran", "https://fortranwiki.org/fortran/show/Modernizing+Old+Fortran"]], see: ["f-build"] });

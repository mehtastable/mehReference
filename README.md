# meh.Reference

Personal quick reference for programming languages, command lines, editors and tools. Type what you need on the home page and the matching syntax shows up straight away, from every guide.

It's a plain static site: no accounts, no servers, nothing to install. To learn a language from the start, use [meh.Tutorials](https://github.com/mehtastable/mehTutorials) instead.

## What's here

| Section | Guides |
|---|---|
| Languages | `python/`, `cpp/` (C and C++), `java/`, `sql/`, `rust/`, `fortran/` |
| Math & statistics | `r/`, `matlab/`, `mathematica/`, `spss/` |
| Command line | `terminal/` (shortcuts, tmux, macOS), `bash/`, `powershell/`, `cmd/` |
| Editors | `vim/`, `editors/` (VS Code, nano, Emacs, regex), `ides/` (which IDE for each language, with download links) |
| Tools & systems | `git/`, `linux/`, `docker/` |
| Side by side | `shells.js` (Bash, PowerShell, Command Prompt), `compare.js` (Python, C, C++, Java, Bash) |

Each guide is its own folder and opens on a printable cheat sheet. Click any piece of code to copy it; press `/` to search. Shortcuts, menus and names don't copy, and program names in the IDE guide link to their download page.

## Open it

Double-click `index.html`. It works offline; without a connection you only lose the IBM Plex Mono font.

**Keys:** `/` search, arrows choose a result, Enter copies it, Shift+Enter opens its page, `[` and `]` previous and next topic, `g` all guides.

**Look:** Appearance > Style switches between Terminal and Classic; Code color switches between Aether Code (colored by meaning) and a single color. Defaults are in `shared/site-config.js`.

## Publish on GitHub Pages

Push the repository, then go to Settings → Pages → Deploy from a branch → `main`, `/ (root)` → Save. It appears at https://mehtastable.github.io/mehReference/.

## Add or change things

**A line of syntax:** find the topic in `<guide>/content/` and add a row to `syn`: `["code", "what it does"]`. It shows up on the topic page, the cheat sheet and in search.

**A topic:** add an entry to a file in `<guide>/content/`:

| Field | What it is |
|---|---|
| `id`, `title`, `cat`, `tags`, `sum` | URL slug, name, category (listed in the guide's `guide.js`), extra search words, one or two sentences |
| `syn` | Rows of `[code, meaning]`. Shortcuts, menu paths and web addresses are recognized; to decide yourself, add `"text"` or `"copy"` as a third value |
| `gotchas` with a source | Write `["the claim", "name of the source", "url"]` instead of plain text, and the source is linked next to it. In `syn`, it's a fourth value: `["name", "url"]` |
| `plain` | `true` when every row holds names or facts instead of code |
| `get` | Download buttons: names from `downloads` in the guide's `guide.js` |
| `gotchas`, `docs`, `when`, `see` | Common mistakes; `[label, url]` links (at least one); when to use it; related ids |
| `code` | Optional complete example, in ``String.raw`...` `` so backslashes stay as typed. In the Bash guide use ``sh`...` `` and write `§{x}` for `${x}` |
| `norun` | Why the example can't be tested automatically |
| `lang`, `std` | Only if different from the guide's language; a label such as `C++20` |

**A guide:** `python3 tools/new_guide.py latex "LaTeX"`, then add it to `guides.js`. A new language also needs a line in `LANG` in `shared/core.js`.

**Learn more:** the list at the bottom of each cheat sheet is `more` in the guide's `guide.js`: `[name, url, what it is]`.

**Split or remove a guide:** each one is a folder. Move topics between `content/` folders, or delete the folder and its line in `guides.js`.

**Search words that mean the same thing** are in `SAME` in `shared/hub.js`.

After any change, run:

```bash
python3 tools/new_guide.py --pages   # only after adding or renaming a content file
python3 tools/run_examples.py        # rebuild search and check the examples
```

`run_examples.py` runs the examples it can and saves their real output. MATLAB, Mathematica and SPSS are paid programs, so their examples run in GNU Octave, Mathics and PSPP, which are free and read the same code. It needs Node and Python 3.12+; examples for a language you don't have installed are skipped and keep their saved output. On macOS, `gcc` is really Clang, so C and C++ are skipped unless you install GCC and set `CC` and `CXX`. `tools/check_links.py` tests every docs link, and `tools/check-workflow.yml` can run both weekly on GitHub (move it to `.github/workflows/`).

## Files

- `index.html`, `shared/hub.js`: home page, search, side-by-side pages
- `shared/guide.js`, `shared/core.js`, `shared/styles.css`: guide pages, header and helpers, styles
- `guides.js`: the list of guides
- `search-index.js`, `<guide>/outputs.js`: generated; don't edit

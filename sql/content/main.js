ENTRIES.push(
{ id: "sql-select", title: "SELECT, WHERE, ORDER BY", cat: "Querying", tags: ["filter", "sort", "limit", "distinct", "like", "between", "in"],
  sum: "Choose columns, filter rows, sort them, and take the first few.",
  syn: [
    ["SELECT name, price FROM part;", "Columns from a table. * means all."],
    ["WHERE price > 5 AND qty < 10", "Filter rows."],
    ["WHERE kind IN ('led', 'cap')", "Any of these."],
    ["WHERE price BETWEEN 1 AND 5", "Range, both ends included."],
    ["WHERE name LIKE 'ESP%'", "Pattern: % is any text, _ is one character."],
    ["WHERE note IS NULL", "Missing. = NULL never matches."],
    ["ORDER BY price DESC, name", "Sort; ascending unless you say DESC."],
    ["LIMIT 10 OFFSET 20", "Rows 21 to 30. SQL Server uses TOP or FETCH."],
    ["SELECT DISTINCT kind", "Remove duplicates."],
    ["price * qty AS total", "Calculated column with a name."],
  ],
  code: String.raw`CREATE TABLE part (id INTEGER PRIMARY KEY, name TEXT, kind TEXT, qty INTEGER, price REAL);
INSERT INTO part (name, kind, qty, price) VALUES
  ('Red LED', 'led', 40, 0.10), ('ESP32', 'mcu', 3, 6.50),
  ('10uF', 'cap', 12, 0.05), ('ESP32-S3', 'mcu', 0, 8.00), ('Blue LED', 'led', 5, 0.15);

SELECT name, qty * price AS value
FROM part
WHERE qty > 0
ORDER BY value DESC
LIMIT 3;

SELECT name FROM part WHERE name LIKE 'ESP%' OR kind IN ('cap');

SELECT DISTINCT kind FROM part ORDER BY kind;`,
  gotchas: ["Without ORDER BY, row order isn't guaranteed.", "Text uses single quotes. Double quotes are for table and column names.", "Mix AND and OR with parentheses: AND is applied first."],
  docs: [["PostgreSQL: queries", "https://www.postgresql.org/docs/current/queries.html"], ["SQLite: SELECT", "https://sqlite.org/lang_select.html"]] },
{ id: "sql-joins", title: "Joins", cat: "Querying", tags: ["inner join", "left join", "full join", "on", "using", "anti join"],
  sum: "Combine rows from two tables that share a key.",
  syn: [
    ["JOIN b ON a.id = b.a_id", "Only rows that match in both (INNER)."],
    ["LEFT JOIN b ON ...", "Every row of a; NULLs where b has none."],
    ["LEFT JOIN b ON ... WHERE b.id IS NULL", "Rows of a with no match."],
    ["RIGHT JOIN, FULL JOIN", "Every row of b; every row of both. MySQL has no FULL."],
    ["CROSS JOIN b", "Every combination."],
    ["JOIN emp m ON e.boss_id = m.id", "Join a table to itself, with aliases."],
    ["USING (id)", "Short form when both columns have the same name."],
  ],
  code: String.raw`CREATE TABLE customer (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE sale (id INTEGER PRIMARY KEY, customer_id INTEGER, total REAL);
INSERT INTO customer VALUES (1, 'Ana'), (2, 'Ben'), (3, 'Cy');
INSERT INTO sale VALUES (10, 1, 25.0), (11, 1, 40.0), (12, 2, 15.0);

SELECT c.name, s.total
FROM customer c JOIN sale s ON s.customer_id = c.id
ORDER BY s.id;

SELECT c.name, COUNT(s.id) AS sales, COALESCE(SUM(s.total), 0) AS spent
FROM customer c LEFT JOIN sale s ON s.customer_id = c.id
GROUP BY c.id
ORDER BY c.name;

SELECT c.name AS never_bought
FROM customer c LEFT JOIN sale s ON s.customer_id = c.id
WHERE s.id IS NULL;`,
  gotchas: ["A condition on the right table in WHERE turns a LEFT JOIN back into an INNER JOIN. Put it in ON.", "After a LEFT JOIN, count a column from the right table. COUNT(*) gives 1 for rows with no match."],
  docs: [["PostgreSQL: joined tables", "https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-JOIN"], ["SQLite: SELECT and joins", "https://sqlite.org/lang_select.html"]] },
{ id: "sql-group", title: "GROUP BY & Aggregates", cat: "Querying", tags: ["count", "sum", "avg", "having", "filter", "aggregate"],
  sum: "Collapse rows into groups and calculate one result for each.",
  syn: [
    ["COUNT(*), COUNT(col), COUNT(DISTINCT col)", "Rows; non-null values; different values."],
    ["SUM(x), AVG(x), MIN(x), MAX(x)", "Totals. NULLs are skipped."],
    ["GROUP BY kind", "One result row per kind."],
    ["HAVING COUNT(*) > 1", "Filter groups, for example to find duplicates. WHERE filters rows before grouping."],
    ["SUM(CASE WHEN ok THEN 1 ELSE 0 END)", "Count only some rows."],
    ["COUNT(*) FILTER (WHERE ok)", "The same, shorter (PostgreSQL, SQLite)."],
    ["ROUND(AVG(x), 2)", "Tidy the result."],
  ],
  code: String.raw`CREATE TABLE lap (driver TEXT, tire TEXT, seconds REAL);
INSERT INTO lap VALUES ('Ana', 'soft', 61.2), ('Ben', 'hard', 63.9), ('Ana', 'hard', 63.0),
  ('Ben', 'soft', 61.8), ('Ana', 'soft', 60.9), ('Cy', 'soft', 62.4);

SELECT driver, COUNT(*) AS laps, MIN(seconds) AS best, ROUND(AVG(seconds), 2) AS mean
FROM lap
GROUP BY driver
HAVING COUNT(*) > 1
ORDER BY best;

SELECT driver, SUM(CASE WHEN tire = 'soft' THEN 1 ELSE 0 END) AS soft_laps
FROM lap GROUP BY driver ORDER BY driver;`,
  gotchas: ["Every selected column should be in GROUP BY or inside an aggregate. SQLite and older MySQL settings let you break this and return a value from some row.", "To find duplicates: GROUP BY the column, HAVING COUNT(*) > 1."],
  docs: [["PostgreSQL: aggregate functions", "https://www.postgresql.org/docs/current/functions-aggregate.html"], ["SQLite: aggregate functions", "https://sqlite.org/lang_aggfunc.html"]] },
{ id: "sql-case-null", title: "NULL, CASE, Text & Dates", cat: "Querying", tags: ["coalesce", "nullif", "case when", "concat", "upper", "date", "substring"],
  sum: "Handle missing values, choose between values, and work with text and dates.",
  syn: [
    ["COALESCE(a, b, 0)", "First value that isn't NULL."],
    ["NULLIF(x, 0)", "NULL when x is 0; avoids dividing by zero."],
    ["CASE WHEN x > 9 THEN 'high' ELSE 'low' END", "If/else."],
    ["a || ' ' || b", "Join text. MySQL uses CONCAT(a, ' ', b)."],
    ["UPPER(s), LENGTH(s), TRIM(s), SUBSTR(s, 1, 3)", "Text helpers."],
    ["REPLACE(s, 'a', 'b')", "Replace text."],
    ["CAST(x AS INTEGER)", "Convert."],
    ["CURRENT_DATE, CURRENT_TIMESTAMP", "Now."],
    ["day + INTERVAL '7 days'", "Date math (PostgreSQL)."],
    ["date(day, '+7 days'), strftime('%Y-%m', day)", "Date math and formatting (SQLite)."],
  ],
  code: String.raw`CREATE TABLE reading (sensor TEXT, value REAL, day TEXT);
INSERT INTO reading VALUES ('a', 12.5, '2026-12-01'), ('b', NULL, '2026-12-22'), ('c', 0, '2027-01-03');

SELECT sensor,
       COALESCE(value, -1) AS value,
       100 / NULLIF(value, 0) AS inverse,
       CASE WHEN value IS NULL THEN 'missing' WHEN value > 10 THEN 'high' ELSE 'low' END AS level
FROM reading;

SELECT UPPER(sensor) || '-' || strftime('%Y-%m', day) AS label, date(day, '+7 days') AS next_week
FROM reading;`,
  gotchas: ["NULL compared with anything is unknown, not false. NOT IN with a NULL in the list returns no rows; use NOT EXISTS.", "Date functions differ between databases more than anything else. Check the manual for yours."],
  docs: [["PostgreSQL: conditional expressions", "https://www.postgresql.org/docs/current/functions-conditional.html"], ["PostgreSQL: date/time functions", "https://www.postgresql.org/docs/current/functions-datetime.html"], ["SQLite: date and time functions", "https://sqlite.org/lang_datefunc.html"]] },
{ id: "sql-tables", title: "Create & Change Tables", cat: "Changing data", tags: ["create table", "primary key", "foreign key", "constraint", "alter", "types"],
  sum: "Define columns, types and rules that keep bad data out.",
  syn: [
    ["id INTEGER PRIMARY KEY", "Unique id; fills itself in on SQLite."],
    ["id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY", "The same on PostgreSQL."],
    ["name TEXT NOT NULL UNIQUE", "Required and different in every row."],
    ["price REAL CHECK (price >= 0)", "Reject bad values."],
    ["created TEXT DEFAULT CURRENT_TIMESTAMP", "Value when none is given."],
    ["REFERENCES customer(id) ON DELETE CASCADE", "Must exist there; deleted along with it."],
    ["ALTER TABLE t ADD COLUMN note TEXT", "Add a column."],
    ["DROP TABLE IF EXISTS t", "Delete the table and its data."],
    ["CREATE VIEW low AS SELECT ...", "Save a query under a name."],
  ],
  code: String.raw`CREATE TABLE project (
  id   INTEGER PRIMARY KEY,
  name TEXT NOT NULL UNIQUE
);
CREATE TABLE task (
  id         INTEGER PRIMARY KEY,
  project_id INTEGER NOT NULL REFERENCES project(id) ON DELETE CASCADE,
  title      TEXT NOT NULL,
  hours      REAL NOT NULL DEFAULT 0 CHECK (hours >= 0)
);
INSERT INTO project (name) VALUES ('robot');
INSERT INTO task (project_id, title, hours) VALUES (1, 'wire motors', 2.5);

INSERT INTO project (name) VALUES ('robot');
INSERT INTO task (project_id, title, hours) VALUES (1, 'test', -1);
INSERT INTO task (project_id, title) VALUES (99, 'orphan');

DELETE FROM project WHERE id = 1;
SELECT COUNT(*) AS tasks_left FROM task;`,
  gotchas: ["SQLite ignores foreign keys unless you run PRAGMA foreign_keys = ON for each connection.", "Store money as NUMERIC(10,2) or whole cents, not as a floating-point number."],
  docs: [["PostgreSQL: constraints", "https://www.postgresql.org/docs/current/ddl-constraints.html"], ["SQLite: foreign keys", "https://sqlite.org/foreignkeys.html"]] },
{ id: "sql-write", title: "INSERT, UPDATE, DELETE, Upsert", cat: "Changing data", tags: ["insert", "update", "delete", "upsert", "on conflict", "returning"],
  sum: "Add, change and remove rows. Always check the WHERE first.",
  syn: [
    ["INSERT INTO t (a, b) VALUES (1, 2), (3, 4);", "Add rows."],
    ["INSERT INTO t (a) SELECT x FROM other;", "Add from a query."],
    ["UPDATE t SET qty = qty - 1 WHERE id = 5;", "Change rows."],
    ["DELETE FROM t WHERE id = 5;", "Remove rows."],
    ["ON CONFLICT (sku) DO UPDATE SET qty = excluded.qty", "Update if it already exists."],
    ["ON CONFLICT DO NOTHING", "Skip rows that already exist."],
    ["ON DUPLICATE KEY UPDATE qty = ...", "MySQL's version."],
    ["RETURNING id", "Give back the changed rows (PostgreSQL, SQLite)."],
  ],
  code: String.raw`CREATE TABLE stock (sku TEXT PRIMARY KEY, qty INTEGER);
INSERT INTO stock VALUES ('led', 40), ('cap', 12);

INSERT INTO stock VALUES ('led', 10), ('mcu', 3)
ON CONFLICT (sku) DO UPDATE SET qty = stock.qty + excluded.qty;
SELECT * FROM stock ORDER BY sku;

UPDATE stock SET qty = qty - 5 WHERE sku = 'cap' RETURNING sku, qty;

DELETE FROM stock WHERE qty < 5;
SELECT COUNT(*) AS items FROM stock;`,
  gotchas: ["UPDATE or DELETE without WHERE changes every row. Run a SELECT with the same WHERE first.", "In code, pass values as parameters. Building SQL from user text allows SQL injection."],
  docs: [["PostgreSQL: INSERT", "https://www.postgresql.org/docs/current/sql-insert.html"], ["SQLite: UPSERT", "https://sqlite.org/lang_upsert.html"]], see: ["sql-python"] },
{ id: "sql-transactions", title: "Transactions", cat: "Changing data", tags: ["begin", "commit", "rollback", "savepoint", "acid", "lock"],
  sum: "Group changes so that they all happen or none do.",
  syn: [
    ["BEGIN;", "Start."],
    ["COMMIT;", "Keep everything."],
    ["ROLLBACK;", "Undo everything since BEGIN."],
    ["SAVEPOINT s; ROLLBACK TO s;", "Undo part of it."],
    ["SELECT ... FOR UPDATE", "Lock rows you're about to change (PostgreSQL, MySQL)."],
  ],
  code: String.raw`CREATE TABLE account (name TEXT PRIMARY KEY, cents INTEGER CHECK (cents >= 0));
INSERT INTO account VALUES ('checking', 5000), ('savings', 1000);

BEGIN;
UPDATE account SET cents = cents + 9000 WHERE name = 'savings';
UPDATE account SET cents = cents - 9000 WHERE name = 'checking';
ROLLBACK;
SELECT * FROM account;`,
  gotchas: ["Keep transactions short; others may be waiting on your locks.", "A handy safety net: BEGIN, run the risky UPDATE, look at the result, then COMMIT or ROLLBACK.", "In MySQL, CREATE, ALTER and DROP commit right away."],
  docs: [["PostgreSQL: transactions", "https://www.postgresql.org/docs/current/tutorial-transactions.html"], ["SQLite: transactions", "https://sqlite.org/lang_transaction.html"]] },
{ id: "sql-cte", title: "Subqueries & WITH", cat: "Going further", tags: ["cte", "with", "exists", "recursive", "subquery", "union"],
  sum: "Use one query inside another, or name the steps with WITH.",
  syn: [
    ["WHERE price > (SELECT AVG(price) FROM part)", "Compare with a single value."],
    ["WHERE id IN (SELECT part_id FROM sale)", "In another query's results."],
    ["WHERE EXISTS (SELECT 1 FROM sale s WHERE s.part_id = p.id)", "At least one match."],
    ["WITH recent AS (SELECT ...) SELECT ... FROM recent", "Name a step."],
    ["WITH RECURSIVE t AS (start UNION ALL next)", "Trees and sequences."],
    ["a UNION b, a UNION ALL b", "Stack results without, or with, duplicates."],
    ["a INTERSECT b, a EXCEPT b", "In both; only in a."],
  ],
  code: String.raw`CREATE TABLE emp (id INTEGER PRIMARY KEY, name TEXT, boss_id INTEGER, pay INTEGER);
INSERT INTO emp VALUES (1, 'Ana', NULL, 90), (2, 'Ben', 1, 60), (3, 'Cy', 2, 50), (4, 'Di', 1, 70);

WITH stats AS (SELECT AVG(pay) AS mean FROM emp)
SELECT name, pay FROM emp, stats WHERE pay > mean ORDER BY pay DESC;

WITH RECURSIVE tree AS (
  SELECT id, name, 0 AS depth, name AS path FROM emp WHERE boss_id IS NULL
  UNION ALL
  SELECT e.id, e.name, t.depth + 1, t.path || ' > ' || e.name
  FROM emp e JOIN tree t ON e.boss_id = t.id
)
SELECT depth, path FROM tree ORDER BY path;`,
  gotchas: ["A subquery used as a value must return at most one row in most databases.", "Give a recursive query a way to stop. Loops in the data can make it run forever."],
  docs: [["PostgreSQL: WITH queries", "https://www.postgresql.org/docs/current/queries-with.html"], ["SQLite: WITH", "https://sqlite.org/lang_with.html"]] },
{ id: "sql-window", title: "Window Functions", cat: "Going further", tags: ["over", "partition by", "row_number", "rank", "lag", "running total", "top n per group"],
  sum: "Calculate across related rows without collapsing them: ranks, running totals, differences.",
  syn: [
    ["ROW_NUMBER() OVER (ORDER BY score DESC)", "1, 2, 3, 4."],
    ["RANK(), DENSE_RANK()", "Ties share a rank; with gaps, without."],
    ["PARTITION BY team", "Start over for each team."],
    ["SUM(x) OVER (ORDER BY day)", "Running total."],
    ["LAG(x) OVER (ORDER BY day), LEAD(x)", "Previous row, next row."],
    ["AVG(x) OVER (ORDER BY day ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)", "Moving average over 7 rows."],
    ["x * 1.0 / SUM(x) OVER ()", "Share of the total."],
  ],
  code: String.raw`CREATE TABLE sale (region TEXT, day INTEGER, amount INTEGER);
INSERT INTO sale VALUES ('east', 1, 10), ('east', 2, 30), ('east', 3, 20), ('west', 1, 50), ('west', 2, 5);

SELECT region, day, amount,
       SUM(amount) OVER (PARTITION BY region ORDER BY day) AS running,
       amount - LAG(amount) OVER (PARTITION BY region ORDER BY day) AS change
FROM sale ORDER BY region, day;

-- Best day per region
SELECT region, day, amount FROM (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY region ORDER BY amount DESC) AS place FROM sale
) AS ranked
WHERE place = 1 ORDER BY region;`,
  gotchas: ["You can't use a window function in WHERE. Wrap the query and filter outside.", "SUM with ORDER BY treats ties as one step. Add ROWS UNBOUNDED PRECEDING to go strictly row by row."],
  docs: [["PostgreSQL: window functions tutorial", "https://www.postgresql.org/docs/current/tutorial-window.html"], ["SQLite: window functions", "https://sqlite.org/windowfunctions.html"]] },
{ id: "sql-indexes", title: "Indexes & Slow Queries", cat: "Going further", tags: ["index", "explain", "performance", "slow", "query plan"],
  sum: "An index lets the database jump to rows instead of reading the whole table.",
  syn: [
    ["CREATE INDEX sale_day ON sale (day);", "Speed up filters and sorts on day."],
    ["CREATE INDEX i ON sale (region, day);", "For region alone, or region and day."],
    ["CREATE UNIQUE INDEX ...", "Also forbids duplicates."],
    ["EXPLAIN QUERY PLAN SELECT ...", "SQLite: SCAN is slow, SEARCH uses an index."],
    ["EXPLAIN ANALYZE SELECT ...", "PostgreSQL: runs the query and shows real times."],
    ["DROP INDEX sale_day;", "Remove."],
  ],
  code: String.raw`CREATE TABLE sale (id INTEGER PRIMARY KEY, region TEXT, day INTEGER, amount INTEGER);
EXPLAIN QUERY PLAN SELECT amount FROM sale WHERE region = 'east' AND day > 5;

CREATE INDEX sale_region_day ON sale (region, day);
EXPLAIN QUERY PLAN SELECT amount FROM sale WHERE region = 'east' AND day > 5;`,
  gotchas: ["Each index makes writes slower. Add them for queries you actually run.", "A function on the column, such as WHERE LOWER(name) = 'x', skips a normal index.", "Primary keys are indexed already. Foreign key columns often aren't."],
  docs: [["PostgreSQL: indexes", "https://www.postgresql.org/docs/current/indexes.html"], ["SQLite: EXPLAIN QUERY PLAN", "https://sqlite.org/eqp.html"]] },
{ id: "sql-python", title: "SQL from Python", cat: "Tools", lang: "python", tags: ["sqlite3", "parameters", "injection", "python", "database"],
  sum: "Python includes SQLite. The pattern is nearly the same for other databases.",
  syn: [
    ["db = sqlite3.connect('app.db')", "Open or create a file."],
    ["db.execute('... WHERE id = ?', (5,))", "Pass values separately, never inside the text."],
    ["db.executemany(sql, rows)", "Many rows."],
    ["cur.fetchone(), cur.fetchall()", "One row, all rows."],
    ["with db:", "Commit at the end, roll back on an error."],
    ["db.row_factory = sqlite3.Row", "Read columns by name."],
  ],
  code: String.raw`import sqlite3

db = sqlite3.connect(":memory:")            # a file name keeps the data
db.row_factory = sqlite3.Row
db.execute("CREATE TABLE part (name TEXT, qty INTEGER)")

with db:                                    # commits, or rolls back on an error
    db.executemany("INSERT INTO part VALUES (?, ?)", [("led", 40), ("mcu", 3)])

wanted = "mcu'; DROP TABLE part; --"        # harmless when passed as a parameter
print(db.execute("SELECT * FROM part WHERE name = ?", (wanted,)).fetchone())

for row in db.execute("SELECT name, qty FROM part WHERE qty > ? ORDER BY qty", (1,)):
    print(row["name"], row["qty"])
db.close()`,
  gotchas: ["A single value still needs a comma to be a tuple: (5,).", "'with db' doesn't close the connection. Call db.close()."],
  docs: [["Python: sqlite3", "https://docs.python.org/3/library/sqlite3.html"]] },
{ id: "sql-clients", title: "sqlite3, psql & mysql Commands", cat: "Tools", tags: ["psql", "sqlite3", "mysql", "dump", "backup", "import csv"],
  sum: "Commands for the database programs themselves, which aren't SQL.",
  syn: [
    ["sqlite3 app.db", "Open a SQLite file. .quit leaves."],
    [".tables, .schema part, .mode box", "SQLite: list tables, show a definition, nicer output."],
    [".import --csv file.csv part", "SQLite: load a CSV."],
    ["sqlite3 app.db .dump > backup.sql", "SQLite: back up."],
    ["psql -h host -U user dbname", "Connect to PostgreSQL. \\q leaves."],
    ["\\l, \\dt, \\d part, \\x", "PostgreSQL: databases, tables, one table, tall output."],
    ["\\copy part FROM 'file.csv' CSV HEADER", "PostgreSQL: load a CSV."],
    ["pg_dump dbname > backup.sql", "PostgreSQL: back up."],
    ["mysql -u user -p dbname", "Connect to MySQL."],
    ["SHOW TABLES; DESCRIBE part;", "MySQL: tables, one table."],
  ],
  gotchas: ["SQL statements need a semicolon at the end. The dot and backslash commands don't."],
  docs: [["SQLite command line", "https://sqlite.org/cli.html"], ["psql", "https://www.postgresql.org/docs/current/app-psql.html"]] });

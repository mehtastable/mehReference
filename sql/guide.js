window.GUIDE = {
  id: "sql", name: "SQL", lang: "sql",
  intro: "Ask questions of a database.",
  groups: [
    { name: "Querying", categories: ["Querying"] },
    { name: "Changing data", categories: ["Changing data"] },
    { name: "Going further", categories: ["Going further"] },
    { name: "Tools", categories: ["Tools"] },
  ],
  picks: [
    ["Keep rows with no match", "LEFT JOIN", "sql-joins", "Missing values come back as NULL."],
    ["Filter after grouping", "HAVING", "sql-group", "WHERE runs before grouping."],
    ["Rank or running total", "Window function", "sql-window", "Keeps every row, unlike GROUP BY."],
    ["Break up a long query", "WITH (CTE)", "sql-cte", "Names each step."],
    ["Insert or update", "ON CONFLICT DO UPDATE", "sql-write", "Works in PostgreSQL and SQLite."],
  ],
  footnote: "Examples were run on SQLite. Differences in PostgreSQL and MySQL are noted where they matter.",
  more: [
    ["SQLBolt", "https://sqlbolt.com/", "Short lessons with exercises."],
    ["PostgreSQL tutorial", "https://www.postgresql.org/docs/current/tutorial.html", "From one of the most used databases."],
    ["Use The Index, Luke", "https://use-the-index-luke.com/", "Free book on making queries fast."],
    ["SQLite documentation", "https://sqlite.org/docs.html", "The official reference."],
  ],
};
window.ENTRIES = [];

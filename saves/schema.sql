CREATE TABLE IF NOT EXISTS saves (
  student TEXT PRIMARY KEY,
  levels  INTEGER NOT NULL DEFAULT 0,   -- a bit for each finished level
  outfit  TEXT,                         -- a JSON list
  animal  TEXT
);

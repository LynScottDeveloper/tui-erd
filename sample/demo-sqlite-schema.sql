-- Demo schema for consistent grid system debugging
-- 6 tables in 2 rows (3 per row), 1 one-to-many relationship
-- Layout: max-width 60 forces 2 rows of 3 tables each

CREATE TABLE t1 (id INT PRIMARY KEY, name TEXT);
CREATE TABLE t2 (id INT PRIMARY KEY, name TEXT);
CREATE TABLE t3 (id INT PRIMARY KEY, name TEXT, t4_id INT REFERENCES t4(id));
CREATE TABLE t4 (id INT PRIMARY KEY, name TEXT);
CREATE TABLE t5 (id INT PRIMARY KEY, name TEXT);
CREATE TABLE t6 (id INT PRIMARY KEY, name TEXT);
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email TEXT UNIQUE,
  password TEXT,
  role TEXT
);

CREATE TABLE projects (
  id SERIAL PRIMARY KEY,
  name TEXT,
  created_by INTEGER
);

CREATE TABLE tasks (
  id SERIAL PRIMARY KEY,
  title TEXT,
  project_id INTEGER,
  assigned_to INTEGER,
  due_date DATE,
  status TEXT
);
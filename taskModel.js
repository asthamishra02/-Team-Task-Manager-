const { Pool } = require("pg");
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

const createTask = async (title, projectId, userId, dueDate) => {
  const result = await pool.query(
    `INSERT INTO tasks (title, project_id, assigned_to, due_date, status)
     VALUES ($1, $2, $3, $4, 'todo') RETURNING *`,
    [title, projectId, userId, dueDate]
  );
  return result.rows[0];
};

const getTasks = async (projectId) => {
  const result = await pool.query(
    "SELECT * FROM tasks WHERE project_id = $1",
    [projectId]
  );
  return result.rows;
};

const updateTask = async (id, status) => {
  const result = await pool.query(
    "UPDATE tasks SET status = $1 WHERE id = $2 RETURNING *",
    [status, id]
  );
  return result.rows[0];
};

module.exports = { createTask, getTasks, updateTask };
import { randomUUID } from 'node:crypto'
import { mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import { todoSchema, type TodoInput, type TodoUpdate } from './schema'

const columns = 'id, title, completed, created_at AS createdAt'

function withDatabase<T>(operation: (database: DatabaseSync) => T): T {
  const path = process.env.TODO_DB_PATH || join(process.cwd(), '.todo-data', 'todos.sqlite')
  mkdirSync(dirname(path), { recursive: true })
  const database = new DatabaseSync(path)

  try {
    database.exec(`
      PRAGMA busy_timeout = 5000;
      CREATE TABLE IF NOT EXISTS todos (
        id TEXT PRIMARY KEY NOT NULL,
        title TEXT NOT NULL,
        completed INTEGER NOT NULL DEFAULT 0 CHECK (completed IN (0, 1)),
        created_at TEXT NOT NULL
      );
    `)
    return operation(database)
  } finally {
    database.close()
  }
}

function readTodo(row: Record<string, unknown>) {
  return todoSchema.parse({ ...row, completed: row.completed === 1 })
}

export function listTodos() {
  return withDatabase((database) => database.prepare(`
    SELECT ${columns} FROM todos ORDER BY created_at DESC, rowid DESC
  `).all().map(readTodo))
}

export function getTodo(id: string) {
  return withDatabase((database) => {
    const row = database.prepare(`SELECT ${columns} FROM todos WHERE id = ?`).get(id)
    return row && readTodo(row)
  })
}

export function createTodo(input: TodoInput) {
  return withDatabase((database) => {
    const row = database.prepare(`
      INSERT INTO todos (id, title, created_at) VALUES (?, ?, ?) RETURNING ${columns}
    `).get(randomUUID(), input.title, new Date().toISOString())

    if (!row) throw new Error('SQLite did not return the created task')
    return readTodo(row)
  })
}

export function updateTodo(id: string, input: TodoUpdate) {
  return withDatabase((database) => {
    const completed = input.completed === undefined ? null : Number(input.completed)
    const row = database.prepare(`
      UPDATE todos SET title = COALESCE(?, title), completed = COALESCE(?, completed)
      WHERE id = ? RETURNING ${columns}
    `).get(input.title ?? null, completed, id)
    return row && readTodo(row)
  })
}

export function deleteTodo(id: string) {
  return withDatabase((database) => Number(
    database.prepare('DELETE FROM todos WHERE id = ?').run(id).changes,
  ) > 0)
}

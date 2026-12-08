import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const todosUrl = "https://to-dos-api.softclub.tj/api/todos";

export type Todo = {
  id: number;
  name: string;
  description: string | null;
  userId: number | null;
  priority: "low" | "medium" | "high";
  dueDate: string | null;
  isCompleted: boolean;
  images: { id: number; url: string }[];
};

export type TodoPage = {
  data: Todo[];
  totalPages: number;
  totalCount: number;
};

export async function getTodos(page: number, search: string): Promise<TodoPage> {
  const query = new URLSearchParams({ page: String(page), pageSize: "10" });
  if (search) query.set("search", search.slice(0, 100));

  const response = await fetchTodos(`${todosUrl}?${query}`, { method: "GET" });
  return response.json();
}

export async function getTodo(id: number): Promise<Todo> {
  const response = await fetchTodos(`${todosUrl}/${id}`, { method: "GET" });
  return response.json();
}

export async function createTodo(form: FormData) {
  "use server";

  try {
    const fields = readFields(form);
    const body = new FormData();

    for (const [name, value] of Object.entries(fields)) {
      if (value !== null) body.set(name, String(value));
    }
    for (const image of readImages(form)) body.append("images", image);

    await fetchTodos(todosUrl, { method: "POST", body });
  } catch (error) {
    returnToTasks({ page: 1, form, error: errorMessage(error), showNewForm: true });
  }

  returnToTasks({ page: 1, form, message: "Task created." });
}

export async function updateTodo(id: number, page: number, form: FormData) {
  "use server";

  try {
    const fields = readFields(form);
    await fetchTodos(`${todosUrl}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(fields),
    });
  } catch (error) {
    returnToTasks({ page, form, todo: id, error: errorMessage(error) });
  }

  returnToTasks({ page, form, todo: id, message: "Changes saved." });
}

export async function deleteTodo(id: number, page: number, form?: FormData) {
  "use server";

  try {
    await fetchTodos(`${todosUrl}/${id}`, { method: "DELETE" });
  } catch (error) {
    returnToTasks({ page, form, error: errorMessage(error) });
  }

  returnToTasks({ page, form, message: "Task deleted." });
}

export async function toggleTodo(id: number, page: number, form?: FormData) {
  "use server";

  try {
    await fetchTodos(`${todosUrl}/${id}/status`, { method: "PATCH" });
  } catch (error) {
    returnToTasks({ page, form, error: errorMessage(error) });
  }

  returnToTasks({ page, form, message: "Task status updated." });
}

export async function addImages(id: number, page: number, form: FormData) {
  "use server";

  try {
    const body = new FormData();
    for (const image of readImages(form)) body.append("images", image);

    await fetchTodos(`${todosUrl}/${id}/images`, { method: "POST", body });
  } catch (error) {
    returnToTasks({ page, form, todo: id, error: errorMessage(error) });
  }

  returnToTasks({ page, form, todo: id, message: "Images uploaded." });
}

export async function deleteImage(id: number, imageId: number, page: number, form?: FormData) {
  "use server";

  try {
    await fetchTodos(`${todosUrl}/images/${imageId}`, { method: "DELETE" });
  } catch (error) {
    returnToTasks({ page, form, todo: id, error: errorMessage(error) });
  }

  returnToTasks({ page, form, todo: id, message: "Image deleted." });
}

async function fetchTodos(url: string, options: RequestInit) {
  let response: Response;
  try {
    response = await fetch(url, {
      ...options,
      cache: "no-store",
      signal: AbortSignal.timeout(20_000),
    });
  } catch {
    throw new Error("Could not connect to Softclub. Try again.");
  }

  if (response.status === 429) {
    throw new Error("Too many requests. Wait a moment and try again.");
  }
  if (!response.ok) {
    throw new Error("Softclub returned HTTP " + response.status + ".");
  }

  return response;
}

function readFields(form: FormData) {
  const name = String(form.get("name") ?? "").trim();
  const description = String(form.get("description") ?? "").trim();
  const userId = Number(form.get("userId"));
  const priority = String(form.get("priority") ?? "medium");
  const dueDate = String(form.get("dueDate") ?? "") || null;

  if (!name || name.length > 100 || !description || description.length > 1000) {
    throw new Error("A title (up to 100 characters) and description (up to 1,000 characters) are required.");
  }
  if (!Number.isInteger(userId) || userId < 1 || userId > 2147483647) {
    throw new Error("Enter the task owner ID.");
  }
  if (!["low", "medium", "high"].includes(priority)) {
    throw new Error("Choose a task priority.");
  }
  if (dueDate && !/^\d{4}-\d{2}-\d{2}$/.test(dueDate)) {
    throw new Error("Check the due date.");
  }

  return { name, description, userId, priority, dueDate };
}

function readImages(form: FormData) {
  const files = form.getAll("images");
  if (files.length < 1 || files.length > 5) {
    throw new Error("Select 1 to 5 images.");
  }

  const images: File[] = [];
  for (const file of files) {
    if (typeof file === "string" || !file.size || file.size > 5_000_000 || !/\.(jpe?g|png|webp|gif)$/i.test(file.name)) {
      throw new Error("Use JPG, PNG, WebP, or GIF images up to 5 MB each.");
    }
    images.push(file);
  }
  return images;
}

function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : "The request failed.";
}

type TaskResult = {
  page: number;
  form?: FormData;
  todo?: number;
  message?: string;
  error?: string;
  showNewForm?: boolean;
};

function returnToTasks(result: TaskResult): never {
  const query = new URLSearchParams({ page: String(result.page) });
  const search = result.form?.get("search");

  if (typeof search === "string" && search) query.set("search", search.slice(0, 100));
  if (result.todo !== undefined) query.set("todo", String(result.todo));
  if (result.showNewForm) query.set("new", "1");
  if (result.error !== undefined) query.set("error", result.error);
  if (result.message !== undefined) {
    revalidatePath("/about");
    query.set("message", result.message);
  }

  redirect(`/about?${query}`);
}

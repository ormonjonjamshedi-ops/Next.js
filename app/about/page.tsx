import Link from "next/link";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { getTodo, getTodos } from "./actions";
import { TaskEditor } from "./task-editor";
import { TaskTable, aboutLink } from "./task-table";

type Query = {
  page?: string;
  search?: string;
  todo?: string;
  new?: string;
  remove?: string;
  message?: string;
  error?: string;
};

export default async function AboutPage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  const page = validNumber(query.page, 1_000_000) ?? 1;
  const search = query.search?.trim().slice(0, 100) ?? "";
  const taskId = validNumber(query.todo, 2147483647);
  const isNewTask = query.new === "1";
  const isDeleting = query.remove === "1";

  const listRequest = getTodos(page, search).catch(() => null);
  const taskRequest = !isNewTask && taskId !== null
    ? getTodo(taskId).catch(() => null)
    : null;
  const [tasks, selectedTask] = await Promise.all([listRequest, taskRequest]);

  return (
    <main className="min-h-screen bg-slate-50/80 text-slate-950">
      <div className="mx-auto max-w-7xl space-y-6 px-5 py-8 sm:px-8 sm:py-12">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight">Tasks</h1>
            <p className="mt-2 text-sm text-slate-600">Manage Softclub tasks, deadlines, and progress</p>
          </div>
          <Button
            render={<Link href={aboutLink(page, search, { new: "1" })} />}
            nativeButton={false}
            className="bg-indigo-600 text-white hover:bg-indigo-700"
          >
            New task
          </Button>
        </header>

        {query.message && <Alert role="status"><AlertDescription>{query.message}</AlertDescription></Alert>}
        {query.error && <Alert variant="destructive"><AlertDescription>{query.error}</AlertDescription></Alert>}

        {(isNewTask || taskId !== null) && (
          <TaskEditor
            isNew={isNewTask}
            isDeleting={isDeleting}
            todo={selectedTask}
            page={page}
            search={search}
            cancelLink={aboutLink(page, search)}
          />
        )}

        <TaskTable tasks={tasks} page={page} search={search} />
      </div>
    </main>
  );
}

function validNumber(value: string | undefined, max: number) {
  const number = Number(value);
  return Number.isInteger(number) && number > 0 && number <= max ? number : null;
}

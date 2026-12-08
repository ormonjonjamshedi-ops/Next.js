import Link from "next/link";
import { AlertCircle, ArrowLeft, ArrowRight, CheckCircle2, Circle, Search } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toggleTodo, type TodoPage } from "./actions";

const priorities = {
  low: { label: "Low", className: "border-sky-200 bg-sky-50 text-sky-800" },
  medium: { label: "Medium", className: "border-amber-200 bg-amber-50 text-amber-900" },
  high: { label: "High", className: "border-rose-200 bg-rose-50 text-rose-800" },
};

export function aboutLink(page: number, search: string, extra?: Record<string, string>) {
  const params = new URLSearchParams({ page: String(page), ...extra });
  if (search) params.set("search", search);
  return `/about?${params}`;
}

export function TaskTable({ tasks, page, search }: { tasks: TodoPage | null; page: number; search: string }) {
  return (
    <Card className="gap-0 overflow-hidden border-slate-200 py-0 shadow-sm">
      <CardHeader className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 px-5 py-5 sm:px-6">
        <div>
          <CardTitle>Task list</CardTitle>
          {tasks && <CardDescription className="mt-1">{tasks.totalCount} {tasks.totalCount === 1 ? "task" : "tasks"}</CardDescription>}
        </div>
        <form action="/about" method="get" className="flex w-full gap-2 sm:w-auto">
          <Input aria-label="Search tasks" name="search" defaultValue={search} maxLength={100} placeholder="Search tasks…" className="sm:w-56" />
          <Button type="submit" variant="outline" size="icon" aria-label="Search"><Search className="size-4" /></Button>
        </form>
      </CardHeader>
      {tasks ? (
        <Table className="min-w-[660px]">
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead className="pl-6">Task</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Due date</TableHead>
              <TableHead className="pr-6 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tasks.data.map((task) => (
              <TableRow key={task.id}>
                <TableCell className="py-3 pl-6">
                  <Link href={aboutLink(page, search, { todo: String(task.id) })} className="font-medium hover:underline">{task.name}</Link>
                  {task.description && <p className="mt-0.5 max-w-64 truncate text-xs text-slate-500">{task.description}</p>}
                </TableCell>
                <TableCell>
                  <form action={toggleTodo.bind(null, task.id, page)}>
                    <input type="hidden" name="search" value={search} />
                    <Button type="submit" variant="ghost" size="sm" aria-label={`Toggle status for ${task.name}`} className={task.isCompleted ? "text-emerald-700" : "text-slate-600"}>
                      {task.isCompleted ? <CheckCircle2 className="size-4" /> : <Circle className="size-4" />}
                      {task.isCompleted ? "Completed" : "In progress"}
                    </Button>
                  </form>
                </TableCell>
                <TableCell><Badge variant="outline" className={priorities[task.priority]?.className}>{priorities[task.priority]?.label ?? task.priority}</Badge></TableCell>
                <TableCell className="text-slate-600 tabular-nums">{task.dueDate ?? "—"}</TableCell>
                <TableCell className="pr-6 text-right">
                  <div className="flex justify-end gap-2">
                    <Button render={<Link href={aboutLink(page, search, { todo: String(task.id) })} />} nativeButton={false} variant="outline" size="sm">Edit</Button>
                    <Button render={<Link href={aboutLink(page, search, { todo: String(task.id), remove: "1" })} />} nativeButton={false} variant="ghost" size="sm" className="text-destructive">Delete</Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {tasks.data.length === 0 && <TableRow><TableCell colSpan={5} className="h-24 text-center text-muted-foreground">No tasks found.</TableCell></TableRow>}
          </TableBody>
        </Table>
      ) : (
        <div className="p-5"><Alert variant="destructive"><AlertCircle /><AlertDescription>Could not load the task list.</AlertDescription></Alert></div>
      )}
      {tasks && (
        <nav aria-label="Task pagination" className="flex items-center justify-between gap-2 border-t px-5 py-4 text-sm text-slate-600 sm:px-6">
          <span>Page {page} of {Math.max(1, tasks.totalPages)}</span>
          <div className="flex gap-2">
            {page > 1 && <Button render={<Link href={aboutLink(page - 1, search)} />} nativeButton={false} variant="outline" size="sm"><ArrowLeft className="size-4" /> Previous</Button>}
            {page < tasks.totalPages && <Button render={<Link href={aboutLink(page + 1, search)} />} nativeButton={false} variant="outline" size="sm">Next <ArrowRight className="size-4" /></Button>}
          </div>
        </nav>
      )}
    </Card>
  );
}

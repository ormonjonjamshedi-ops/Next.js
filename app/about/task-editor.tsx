import Image from "next/image";
import Link from "next/link";
import { AlertCircle, ImagePlus, Trash2 } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { addImages, createTodo, deleteImage, deleteTodo, updateTodo, type Todo } from "./actions";

export function TaskEditor({ isNew, isDeleting, todo, page, search, cancelLink }: {
  isNew: boolean;
  isDeleting: boolean;
  todo: Todo | null;
  page: number;
  search: string;
  cancelLink: string;
}) {
  let title = "Edit task";
  if (isDeleting) title = "Delete task";
  if (isNew) title = "New task";

  return (
    <Card className="border-indigo-200 shadow-sm">
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div>
          <CardTitle>{title}</CardTitle>
          {todo && <CardDescription className="mt-1">Task #{todo.id}</CardDescription>}
        </div>
        <Button render={<Link href={cancelLink} />} nativeButton={false} variant="ghost" size="sm">Cancel</Button>
      </CardHeader>
      <CardContent className="space-y-6">
        {isNew && <TaskForm page={page} search={search} />}

        {!isNew && !todo && (
          <Alert variant="destructive"><AlertCircle /><AlertDescription>Could not load the task.</AlertDescription></Alert>
        )}

        {!isNew && !isDeleting && todo && (
          <>
            <TaskForm todo={todo} page={page} search={search} />
            <TaskImages todo={todo} page={page} search={search} />
          </>
        )}

        {!isNew && isDeleting && todo && (
          <form action={deleteTodo.bind(null, todo.id, page)} className="space-y-4">
            <input type="hidden" name="search" value={search} />
            <p className="text-sm">Delete <strong>{todo.name}</strong> and its images?</p>
            <Button type="submit" variant="destructive"><Trash2 className="size-4" /> Delete task</Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
}

function TaskForm({ todo, page, search }: { todo?: Todo; page: number; search: string }) {
  const saveTask = todo ? updateTodo.bind(null, todo.id, page) : createTodo;

  return (
    <form action={saveTask} className="space-y-4">
      {todo && <input type="hidden" name="search" value={search} />}
      <TodoFields todo={todo} />
      <Button type="submit" className="bg-indigo-600 text-white hover:bg-indigo-700">
        {todo ? "Save changes" : "Create task"}
      </Button>
    </form>
  );
}

function TaskImages({ todo, page, search }: { todo: Todo; page: number; search: string }) {
  return (
    <section className="space-y-3 border-t pt-5">
      <h2 className="font-semibold">Images</h2>
      {todo.images.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {todo.images.map((image) => (
            <Card key={image.id} className="gap-0 overflow-hidden py-0">
              <Image unoptimized src={image.url} alt={`Image for ${todo.name}`} width={240} height={160} className="aspect-[3/2] w-full bg-slate-100 object-cover" />
              <form action={deleteImage.bind(null, todo.id, image.id, page)} className="p-2">
                <input type="hidden" name="search" value={search} />
                <Button type="submit" variant="ghost" size="sm" className="text-destructive"><Trash2 className="size-4" /> Delete image</Button>
              </form>
            </Card>
          ))}
        </div>
      ) : <p className="text-sm text-muted-foreground">No images.</p>}
      <form action={addImages.bind(null, todo.id, page)} className="flex flex-wrap items-end gap-3">
        <input type="hidden" name="search" value={search} />
        <div className="grid gap-2">
          <Label htmlFor="add-images">New images (up to 5)</Label>
          <Input id="add-images" name="images" type="file" multiple accept=".jpg,.jpeg,.png,.webp,.gif" required />
        </div>
        <Button type="submit" variant="outline"><ImagePlus className="size-4" /> Upload</Button>
      </form>
    </section>
  );
}

function TodoFields({ todo }: { todo?: Todo }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="grid gap-2 sm:col-span-2">
        <Label htmlFor="todo-name">Title</Label>
        <Input id="todo-name" name="name" defaultValue={todo?.name} required maxLength={100} />
      </div>
      <div className="grid gap-2 sm:col-span-2">
        <Label htmlFor="todo-description">Description</Label>
        <Textarea id="todo-description" name="description" rows={3} defaultValue={todo?.description ?? ""} required maxLength={1000} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="todo-priority">Priority</Label>
        <NativeSelect id="todo-priority" name="priority" defaultValue={todo?.priority ?? "medium"} className="w-full">
          <NativeSelectOption value="low">Low</NativeSelectOption>
          <NativeSelectOption value="medium">Medium</NativeSelectOption>
          <NativeSelectOption value="high">High</NativeSelectOption>
        </NativeSelect>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="todo-date">Due date</Label>
        <Input id="todo-date" name="dueDate" type="date" defaultValue={todo?.dueDate ?? ""} />
      </div>
      {todo?.userId ? (
        <input type="hidden" name="userId" value={todo.userId} />
      ) : (
        <div className="grid gap-2">
          <Label htmlFor="todo-owner">Task owner ID</Label>
          <Input id="todo-owner" name="userId" type="number" min={1} max={2147483647} required />
        </div>
      )}
      {!todo && (
        <div className="grid gap-2">
          <Label htmlFor="todo-image">Image (up to 5 MB)</Label>
          <Input id="todo-image" name="images" type="file" accept=".jpg,.jpeg,.png,.webp,.gif" required />
        </div>
      )}
    </div>
  );
}

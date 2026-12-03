# SoftClub Tasks

## Run the app

In the `my-app` folder:

```powershell
npm ci
npm run dev
```

Open [Users](http://localhost:3000/) or [Tasks](http://localhost:3000/tasks). Use the Tasks link beside a user to open that user's tasks.

## How the files fit together

| File or folder | Job |
| --- | --- |
| `app/page.tsx` and `components/users/` | Show the read-only user list. |
| `components/directory-controls.tsx` | Provides the search form and pagination for Users and Tasks. |
| `app/tasks/page.tsx` | Opens Tasks and reads the owner filter from the URL. |
| `components/tasks/tasks-page.tsx` | Loads the list and statistics, applies filters, and changes task status. |
| `components/tasks/task-form.tsx` | Uses React Hook Form to collect values for creating and editing tasks. |
| `components/tasks/tasks-table.tsx` | Shows task rows and image previews. |
| `components/tasks/task-dialog.tsx` and `task-images.tsx` | Open the task form, confirm task deletion, and show or upload images when editing. |
| `lib/tasks/schema.ts` | Uses Zod to validate tasks, image files, and responses. |
| `lib/tasks/store.ts` | Uses Zustand to remember filters and pagination. |
| `lib/tasks/api.ts` and `lib/softclub.ts` | Send the requests and handle HTTP errors. |
| `components/ui/` | Holds the shared shadcn/ui controls. |

## Follow one task from form to API

1. Start with `submitTaskForm` in `components/tasks/task-form.tsx`. React Hook Form collects the fields and Zod checks them.
2. TanStack Query runs `saveTask`, which calls `createTask` or `updateTask` in `lib/tasks/api.ts`. Creation sends fields and images as `FormData`. Editing sends JSON.
3. After saving, `refreshTasks` in `components/tasks/tasks-page.tsx` asks TanStack Query to reload the task list. Zustand stores the search, status filter, and page number.

The browser connects directly to the [SoftClub API](https://to-dos-api.softclub.tj/swagger/index.html).

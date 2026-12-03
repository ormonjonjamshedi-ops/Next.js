import Link from 'next/link'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import type { User } from '@/lib/users/schema'

export function UsersTable({ users }: { users: User[] }) {
  return (
    <Table aria-label="Users" className="min-w-[430px]">
      <TableHeader className="border-t bg-muted/50">
        <TableRow>
          <TableHead scope="col">Name</TableHead>
          <TableHead scope="col">Age</TableHead>
          <TableHead scope="col">Status</TableHead>
          <TableHead scope="col">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        
        {users.map((user) => (
          <TableRow key={user.id}>
            <TableCell className="wrap-anywhere font-medium">{user.name}</TableCell>
            <TableCell>{user.age}</TableCell>
            <TableCell>{user.status ? 'Active' : 'Inactive'}</TableCell>
            <TableCell>
              <Link href={`/tasks?userId=${user.id}`} className="px-2 text-sm font-medium text-primary hover:underline" aria-label={`Tasks for ${user.name}`}>
                Tasks
              </Link>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

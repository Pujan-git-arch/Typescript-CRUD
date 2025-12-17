import type { User } from "../types/user.types";
import { deleteUser } from "../api/users.api";
import { useQueryClient } from "@tanstack/react-query";

export default function UsersTable({ users }: { users: User[] }) {
  const queryClient = useQueryClient();

  const handleDelete = async (id: number) => {
    await deleteUser(id);
    queryClient.invalidateQueries({ queryKey: ["users"] });
  };

  return (
    <table border={1}>
      <thead>
        <tr>
          <th>Username</th>
          <th>Email</th>
          <th>Role</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {users.map((u) => (
          <tr key={u.id}>
            <td>{u.username}</td>
            <td>{u.email}</td>
            <td>{u.user_role}</td>
            <td>
              <button onClick={() => handleDelete(u.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

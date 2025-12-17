import { useQuery } from "@tanstack/react-query";
import { fetchUsers } from "../api/users.api";
import UsersTable from "../components/UsersTable";
import CreateUserForm from "../components/CreateUserForm";

export default function Users() {
  const { data, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });

  if (isLoading) return <p>Loading...</p>;

  return (
    <>
      <h2>User Management</h2>
      <CreateUserForm />
      <UsersTable users={data.data} />
    </>
  );
}

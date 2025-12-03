import { useQuery } from "@tanstack/react-query";
import axios from "axios";

interface User {
  id: number;
  name: string;
}

const fetchUsers = async (): Promise<User[]> => {
  const res = await axios.get("https://jsonplaceholder.typicode.com/users");
  return res.data;
};
export default function UserList() {
  const { data, isLoading, error } = useQuery<User[], Error>({
    queryKey:['users'],
    queryFn:fetchUsers{
          refetchInterval: 5000, // 5 saniyədə bir fetch edəcək
    }
  });

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <ul>
      {data?.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );

}

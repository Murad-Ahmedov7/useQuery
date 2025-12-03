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
    queryKey['users'],
    queryFn:fetchUsers,
  });
  return <div>UserList</div>;
}

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useState, useEffect } from "react";

type User = { id: number; name: string };

export default function AddUserForm() {
  const queryClient = useQueryClient();
  const [users, setUsers] = useState<User[]>([]); // Lokal list (server + yeni user-lər)

  // useQuery ilə serverdən başlanğıc data
  const { data: serverUsers = [], isLoading } = useQuery<User[], Error>({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await axios.get("https://jsonplaceholder.typicode.com/users");
      return res.data;
    },
  });

  // Server datanı lokal state-ə əlavə edirik
  useEffect(() => {
    setUsers(serverUsers);
  }, [serverUsers]);

  // addUser funksiyası
  const addUser = async (newUser: User): Promise<User> => {
    const res = await axios.post(
      "https://jsonplaceholder.typicode.com/users",
      newUser
    );
    return res.data;
  };

  const mutation = useMutation({
    mutationFn: addUser,
    onSuccess: (newUser) => {
      console.log("Yeni istifadəçi:", newUser.name);

      // Yeni user-ləri lokal state-ə əlavə edirik
      setUsers((prev) => [...prev, newUser]);

      // Cache-i də güncəlləyə bilərik
      queryClient.setQueryData<User[]>(["users"], (old) => {
        if (!old) return [newUser];
        return [...old, newUser];
      });
    },
  });

  if (isLoading) return <p>Loading...</p>;

  return (
    <div>
      <h2>User List</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>

      <button
        onClick={() =>
          mutation.mutate({
            id: Math.floor(Math.random() * 1000),
            name: "YeniUser",
          })
        }
      >
        Add User
      </button>
    </div>
  );
}

import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";

type User = { id: number; name: string };

export default function AddUserForm() {
  const [showList, setShowList] = useState<boolean>(false);
  const [users, setUsers] = useState<User[]>([]); // Lokal list

  const queryClient = useQueryClient();

  const addUser = async (newUser: User): Promise<User> => {
    const res = await axios.post(
      "https://jsonplaceholder.typicode.com/users",
      newUser
    );
    return res.data;
  };

  const mutation = useMutation({
    mutationFn: addUser,
    onSuccess: (data) => {
      console.log("Yeni istifadəçi:", data.name);

      // Lokal state-i güncəlləyirik
      setUsers((prev) => [...prev, data]);

      // UserList göstərmək üçün showList true edirik
      setShowList(true);

      // Cache-i güncəlləyirik, köhnə datalar da qalır
      queryClient.setQueryData<User[]>(["users"], (old) => {
        if (!old) return [data];
        return [...old, data];
      });
    },
  });

  return (
    <div>
      <button
        onClick={() =>
          mutation.mutate({
            id: Math.floor(Math.random() * 1000),
            name: "Murad",
          })
        }
      >
        Add User
      </button>

      {showList && (
        <div>
          <h2>User List</h2>
          <ul>
            {users.map((user) => (
              <li key={user.id}>{user.name}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

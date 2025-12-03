import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";

export default function AddUserForm() {
  interface User {
  id: number;
  name: string;
}
    const [showList,setShowList]=useState<boolean>(false)
   const { data, isLoading, error } = useQuery<User[], Error>({
     queryKey: ['users'],     // cache açarı
    queryFn: fetchUsers,     // data çəkən funksiya
  
    });
    queryKey: ["users"],
    queryFn: async () => {
      const res = await axios.get("https://jsonplaceholder.typicode.com/users");
      return res.data;
    },
  });

    // Funksiya: serverə POST edir
  const addUser = async (newUser: { id: number; name: string }) => {
    const res = await axios.post(
      "https://jsonplaceholder.typicode.com/users",
      newUser
    );
    return res.data;
  };

  const queryClient = useQueryClient();


  const mutation = useMutation({
    mutationFn: addUser,
    onSuccess: (data) => {
      console.log("Yeni istifadəçi:", data.name);
      // Buttona basdıqdan sonra UserList-i yenilə
      queryClient.invalidateQueries({
        queryKey: ["users"],
      });
    },
  });

  return (
    <div>
      <button onClick={() => mutation.mutate({ id: 1, name: "Murad" })}>
        Add User
      </button>
      {
        showList &&
          <ul>
      {data?.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
      }
    </div>
  );
}

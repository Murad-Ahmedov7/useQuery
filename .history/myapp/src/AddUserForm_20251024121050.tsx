import React from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

type User = { id: number; name: string };

// fetchUsers funksiyası
const fetchUsers = async (): Promise<User[]> => {
  const res = await axios.get('https://jsonplaceholder.typicode.com/users');
  return res.data;
};

export default function App() {
  const queryClient = useQueryClient();

  // useQuery: UserList üçün
  const { data: users, isLoading } = useQuery<User[], Error>({
    queryKey: ['users'],
    queryFn: fetchUsers,
    refetchInterval: 5000, // 5 saniyədə bir auto fetch
  });

  // addUser funksiyası
  const addUser = async (newUser: User): Promise<User> => {
    const res = await axios.post('https://jsonplaceholder.typicode.com/users', newUser);
    return res.data;
  };

  // mutation
  const mutation = useMutation({
    mutationFn: addUser,
    onSuccess: (newUser) => {
      console.log('Yeni istifadəçi əlavə olundu:', newUser.name);

      // 1️⃣ Lokal cache-i güncəlləyirik
      queryClient.setQueryData<User[]>(['users'], (oldData = []) => [...oldData, newUser]);

      // 2️⃣ İstəsək invalidateQueries ilə də yenidən fetch edə bilərik
      // queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });

  if (isLoading) return <p>Loading...</p>;

  return (
    <div>
      <h2>User List</h2>
      <ul>
        {users?.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>

      <button
        onClick={() => mutation.mutate({ id: Math.floor(Math.random() * 1000), name: 'Murad' })}
      >
        Add User
      </button>
    </div>
  );
}

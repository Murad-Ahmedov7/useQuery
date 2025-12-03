import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

export default function AddUserForm() {
  interface User {
    id: number;
    name: string;
  }

  // Funksiya: serverə POST edir
  const addUser = async (newUser: { name: string }): Promise<User> => {
    const res = await axios.post('https://jsonplaceholder.typicode.com/users', newUser);
    return res.data;
  };

  // useMutation - generic tip əlavə edildi
  const mutation = useMutation<User, Error, { name: string }>(addUser, {
    onSuccess: (data):any[]=> {
      console.log(data.name); // ✅ TypeScript bilir ki, data → User
    },
  });

  return (
    <div>
      <button
        onClick={() => mutation.mutate({ name: 'Murad' })}
      >
        Add User
      </button>
    </div>
  );
}
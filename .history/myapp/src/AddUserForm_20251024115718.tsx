import { useMutation } from '@tanstack/react-query';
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
const mutation = useMutation({
  mutationFn: addUser, // buraya funksiyanı qoyursan
  onSuccess: (data) => {
    console.log(data.name);
  },
})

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
import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

export default function AddUserForm() {
interface User {
  id: number;
  name: string;
}

const addUser = async (newUser: { name: string }):Promise<User> => {
  const res = await axios.post('https://jsonplaceholder.typicode.com/users', newUser);
  return res.data;
};

  const mutation = useMutation<User, Error, { name: string }>(addUser, {
    onSuccess: (data) => {
      console.log(data.name); // ✅ TypeScript bilir ki, data → User
    },
  });

  return (
    <div>
        Hello
    </div> 
)
}

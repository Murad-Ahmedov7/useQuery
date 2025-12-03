import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

export default function AddUserForm() {

const addUser = async (newUser: { name: string }) => {
  const res = await axios.post('https://jsonplaceholder.typicode.com/users', newUser);
  return res.data;
};

const mutation = useMutation(addUser, {
  onSuccess: (data) => {
    console.log(data); // TypeScript özü infer edir, data → infer tip
  },
});

  return (
    <div>
        Hello
    </div> 
)
}

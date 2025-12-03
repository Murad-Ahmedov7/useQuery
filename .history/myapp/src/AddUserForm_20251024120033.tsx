import { useMutation } from '@tanstack/react-query';
import axios from 'axios';

export default function AddUserForm() {

  // Funksiya: serverə POST edir
  const addUser = async (newUser: { id:number,name: string }) => {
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
        onClick={() => mutation.mutate({ id:1,name: 'Murad' })}
      >
        Add User
      </button>
    </div>
  );
}
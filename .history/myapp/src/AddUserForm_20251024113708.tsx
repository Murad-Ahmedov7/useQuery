import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

export default function AddUserForm() {

const addUser=async(newUser:string)=>{
  const res = await axios.post('https://jsonplaceholder.typicode.com/users', newUser);
  return res.data
}

const mutation=useMutation(addUser,{
    
})

  return (
  
)
}

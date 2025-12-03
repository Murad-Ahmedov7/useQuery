import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useState, useEffect } from "react";

type User = { id: number; name: string };

export default function AddUserForm() {
  const [showList, setShowList] = useState<boolean>(false);
  const [users, setUsers] = useState<User[]>([]); // Lokal list

  const queryClient = useQueryClient();

  // 1️⃣ Serverdən başlanğıc user-ləri çəkmək
  const { data: serverUsers = [], isLoading } = useQuery<User[], Error>({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await axios.get("https://jsonplaceholder.typicode.com/users");
      return res.data;
    },
  });

  // 2️⃣ Server data gəldikdə lokal state-ə əlavə edirik
  useEffect(() => {
    setUsers(serverUsers);
  }, [serverUsers]);

  // 3️⃣ Yeni user əlavə edən funksiya
  const addUser = async (newUser: User): Promise<User> => {
    const res = await axios.post(
      "https://jsonplaceholder.typicode.com/users",
      newUser
    );
    return res.data;
  };

  // 4️⃣ useMutation
  const mutation = useMutation({
    mutationFn: addUser,
    onSuccess: (data) => {
      console.log("Yeni istifadəçi:", data.name);

      // Lokal listi güncəlləyirik
      setUsers((prev) => [...prev, data]);

      // Listi göstər
      setShowList(true);

      // Cache-i də güncəlləyə bilərik (optional)
    //   queryClient.setQueryData<User[]>(["users"], (old = []) => [...old, data]);
    },
  });

  if (isLoading) return <p>Loading...</p>;

  return (
    <div>
      <button
        onClick={() =>
          mutation.mutate({
            id: Math.floor(Math.random() * 1000), // unik ID
            name: "Murad",
          })
        }
      >
        Add User
      </button>

      {showList && (
        <ul>
          {users.map((user) => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}



// Mantine
// React hook form
// React query (useQuery useMutation)
// View ve locig ayirmaq ucun VM arxitekturasi



// Mantine — “Tailwind CSS”, “Material UI” və “Chakra UI” kimi kitabxanalara alternativ olan, modular quruluşa,
//  tema dəyişmə qabiliyyətinə və TypeScript dəstəyinə malik müasir React komponent kitabxanasıdır.



// react node


// 🔹 QAYDA

// ReactNode → "həmişə render edilə bilən dəyər"

// JSX, string, number, array, fragment və s. daxil ola bilər

// Default children, label, content prop-larında istifadə olunur

// Misal:

// label: <span>Salam</span>
// label: "Text"
// label: 123


// Xülasə: ReactNode = hər şey render edilə bilər

// Generic <T> → "istifadəçi tipi seçir / məhdudlaşdırır"

// <T> ilə sən label-in tipini özün seçirsən: string, number, JSX və ya başqa tip

// Default verilsə (məsələn <T = ReactNode>) → ReactNode kimi işləyir

// Amma lazım olsa TServiceGridTypes<string> → yalnız string olar

// const items: TServiceGridTypes<string>[] = [
//   { value: "small", label: "Yalnız string olar" }
// ];


// JSX verməyə çalışsan səhv verəcək

// Xülasə: <T> = tip seçmək imkanı verir, lazım olsa məhdudlaşdırır

// 🔹 Yadda saxlamaq üçün sadə bənzətmə:
// Növ	Tipi	Fleksibilik	Misal
// ReactNode	Həmişə render edilə bilər	Maksimum	<span>Hello</span> / "Hello" / 123
// Generic <T>	İstifadəçi seçir	Sən seçirsən	<TServiceGridTypes<string>> → yalnız string, <TServiceGridTypes<number>> → yalnız number

// 💡 Əsas:

// ReactNode → default “hər şey render oluna bilər”

// Generic <T> → “sən tipini seçirsən, lazım olsa məhdudlaşdırırsan”
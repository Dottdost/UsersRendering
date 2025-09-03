import { User } from "@/types/user";

export async function generateStaticParams() {
  const responce = await fetch("https://jsonplaceholder.typicode.com/users");
  const users: User[] = await responce.json();

  return users.map((user) => ({ userId: String(user.id) }));
}

interface Props {
  params: Promise<{ userId: string }>;
}
export default async function UserInfo({ params }: Props) {
  const { userId } = await params;
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/users/${userId}`
  );
  const user = await res.json();

  return (
    <div>
      <h2>User Name -{user.name}</h2>
      <p>Phone - {user.phone}</p>
    </div>
  );
}

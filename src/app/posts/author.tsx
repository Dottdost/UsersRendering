type Author = {
  id: number;
  name: string;
};
export async function Author({ userId }: { userId: number }) {
  await new Promise((res) => setTimeout(res, 3000));
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/users/${userId}`
  );
  const user: Author = await response.json();
  return (
    <div>
      <p>{user.name}</p>
    </div>
  );
}

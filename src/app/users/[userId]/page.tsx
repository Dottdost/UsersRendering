import { users } from "../../../../data";

interface Props {
  params: { userId: string };
}
export async function generateStaticParams() {
  return users.slice(0, 5).map((u) => ({ userId: u.id }));
}

export default async function UserInfo({ params }: Props) {
  const { userId } = await params;
  const user = users.find((u) => u.id === userId);
  return (
    <div>
      <div className="p-4 borser-2 border-red-200">
        <h1 className="text-4xl font-semibold mb-5">
          User name - {user?.name}
        </h1>
        <h2 className="text-4xl font-semibold mb-5">
          User adress - {user?.address.city}
        </h2>
        <h2 className="text-4xl font-semibold mb-5">
          User company - {user?.company.name}
        </h2>
        <p className="text-red-500 font-semibold text-3xl">
          Rendered at -{new Date().toLocaleString()}
        </p>
      </div>
    </div>
  );
}

import Link from "next/link";

export default function Users() {
  return (
    <div>
      <h1>Users page</h1>
      <ul>
        <li>
          <Link href={"/users/1"}>user 1</Link>
        </li>
        <li>
          <Link href={"/users/2"}>user 2</Link>
        </li>
        <li>
          <Link href={"/users/3"}>user 3</Link>
        </li>
      </ul>
    </div>
  );
}

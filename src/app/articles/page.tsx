import Link from "next/link";
import Recom from "./recom";
import { Suspense } from "react";

export default function Articles() {
  return (
    <div>
      <h1>Articles page</h1>
      <ul>
        <li>
          <Link href={"/articles/1"}>Article 1</Link>
        </li>
        <li>
          <Link href={"/articles/2"}>Article 2</Link>
        </li>
        <li>
          <Link href={"/articles/3"}>Article 3</Link>
        </li>
      </ul>
      <Suspense
        fallback={
          <h2 className="text-3xl font-semibold text-blue-500">Loading...</h2>
        }
      >
        <Recom />
      </Suspense>
    </div>
  );
}

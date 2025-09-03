// "use client";

import { Post } from "@/types/user";
import { Suspense } from "react";
import { Author } from "./author";

// import useSWR from "swr";
// interface Post {
//   userId: number;
//   id: number;
//   title: string;
//   body: string;
// }
// const fetcher = async (): Promise<Post[]> => {
//   const response = await fetch("https://jsonplaceholder.typicode.com/posts");
//   return await response.json();
// };
// export default function PostsPage() {
//   const { data, error, isLoading } = useSWR(`/posts`, fetcher);
//   if (error) {
//     <h1>ERROR - {error}</h1>;
//   }
//   return (
//     <div>
//       <h2>POSTS</h2>
//       {isLoading ? (
//         <h2>...loading</h2>
//       ) : (
//         data?.map((post) => (
//           <div key={post.id}>
//             <h1>ID-{post.id}</h1>
//             <h3>{post.title}</h3>
//             <p>{post.body}</p>
//           </div>
//         ))
//       )}
//     </div>
//   );
// }
export default async function PostsPage() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts: Post[] = await response.json();
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-center text-4xl font-extrabold tracking-tight mb-10">
        <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
          Blog Posts
        </span>
      </h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <div
            key={post.id}
            className="group rounded-2xl border border-zinc-200/60 bg-white/80 p-6 shadow-sm transition
                         hover:shadow-lg hover:-translate-y-0.5
                         dark:border-zinc-800 dark:bg-zinc-900/70 dark:shadow-none"
          >
            <h2
              className="text-xl font-semibold leading-snug text-zinc-900 transition-colors
                             group-hover:text-indigo-600 dark:text-zinc-50 dark:group-hover:text-indigo-400"
            >
              {post.title}
            </h2>

            <p className="mt-3 text-zinc-600 leading-relaxed line-clamp-4 dark:text-zinc-300">
              {post.body}
            </p>

            <div className="mt-6 flex items-center justify-between">
              <div className="text-xs uppercase tracking-wide text-zinc-500 dark:text-zinc-400"></div>
              <Suspense fallback={<div>loading...</div>}>
                <Author userId={post.userId} />
              </Suspense>
              <span
                className="rounded-full bg-zinc-100 px-3 py-1 text-xs text-zinc-600
                                 group-hover:bg-indigo-50 group-hover:text-indigo-700
                                 dark:bg-zinc-800 dark:text-zinc-300 dark:group-hover:bg-zinc-700"
              >
                #{post.id}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

import Link from "next/link";


async function getPosts() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");

  return res.json();
}

export default async function PostsPage() {

  const posts = await getPosts();

  return (
    <div className="justify-start items-center flex flex-col">
      <h1 className="bg-gray-800 text-white shadow rounded-2xl w-100 mb-4 mt-4 justify-center px-8 text-4xl">SSG Posts</h1>

      <ul>
        {posts.slice(0,5).map((post: any) => (
          <li key={post.id} className="mb-2 bg-amber-400 p-2 rounded text-amber-50 w-100 hover:bg-amber-500">
            <Link href={`/posts/${post.id}`}>
              {post.title}
            </Link>
          </li>
        ))}
      </ul>

    </div>
  );
}
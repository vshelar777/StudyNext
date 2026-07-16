import Link from "next/link";

export const revalidate = 20;

type Params = {
  params: {
    id: string;
  };
};

async function getPost(id: string) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);

  return res.json();
}

export async function generateStaticParams() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");

  const posts = await res.json();

  return posts.slice(0, 5).map((post: any) => ({
    id: post.id.toString(),
  }));
}

export default async function PostPage({ params }: Params) {
  const resolvedParams = await params;
  console.log("Generating page for post ID:", resolvedParams.id);
  const post = await getPost(resolvedParams.id);

  return (
    <div className=" items-center justify-center">
        <p className="w-fit text-2xl font-bold text-white bg-gray-600 mt-4 px-4 py-4 ring rounded-2xl">ISG Posts</p>
      <h1 className="w-fit text-2xl font-bold text-white bg-gray-600 mt-4 px-4 py-4 ring rounded-2xl ">Title : {post.title}</h1>
      <p className="w-fit text-xl font-semibold text-white bg-amber-600 mt-4 px-4 ring rounded-2xl py-4">{post.body}</p>
      <button className=" bg-gray-800 text-white p-2 mt-4 rounded-lg cursor-pointer flex items-center justify-center active:scale-95">
       <Link href="/posts">Back to Posts</Link> 
        </button>
    </div>

  );
}

import posts from "@/data/data";

export async function GET() {
  return new Response(JSON.stringify(posts), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
    },
  });
}

export async function POST(request: Request) {
  const post = await request.json();

  const newPost = {
    id: posts.length + 1,
    name: post.name,
    photo: post.photo,
    title: post.title,
    subtitle: post.subtitle,
    content: post.content,
  };

  posts.push(newPost);

  return new Response(
    JSON.stringify({ message: "Post created successfully", posts }),
    {
      status: 201,
      headers: {
        "Content-Type": "application/json",
      },
    },
  );
}

import posts from "@/data/data";
import { NextRequest } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const postId = parseInt(id, 10);
  const post = posts.find((p) => p.id === postId);
  if (!post) {
    return new Response("Post not found", { status: 404 });
  }
  return new Response(JSON.stringify(post), {
    headers: { "Content-Type": "application/json" },
  });
}

//searhing with keyword
export async function POST(request: NextRequest) {
  const searchURL = request.nextUrl;
  const searchParams = searchURL.searchParams;
  const searchQuery = searchParams.get("search") || "";

  const filteredPosts = posts.filter(
    (post) =>
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );
  return new Response(JSON.stringify(filteredPosts), {
    headers: { "Content-Type": "application/json" },
  });
}

//to edit a post we will use patch method and to delete a post we will use delete method
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const postId = parseInt(id, 10);
  const postIndex = posts.findIndex((p) => p.id === postId);
  if (postIndex === -1) {
    return new Response("Post not found", { status: 404 });
  }

  const updatedPost = await request.json();
  Object.assign(posts[postIndex], updatedPost);

  return new Response(
    JSON.stringify({
      message: "Post updated successfully",
      post: posts[postIndex],
    }),
    {
      headers: { "Content-Type": "application/json" },
    },
  );
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const postId = parseInt(id, 10);
  const postIndex = posts.findIndex((p) => p.id === postId);
  if (postIndex === -1) {
    return new Response("Post not found", { status: 404 });
  }

  posts.splice(postIndex, 1);

  return new Response(
    JSON.stringify({
      message: "Post deleted successfully",
    }),
    {
      headers: { "Content-Type": "application/json" },
    },
  );
}

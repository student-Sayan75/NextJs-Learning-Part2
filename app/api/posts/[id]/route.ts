import posts from "@/data/data";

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

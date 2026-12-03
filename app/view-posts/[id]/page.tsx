import { Suspense } from "react";
import PostDetails from "./PostDetails";

async function PostDetailsContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <PostDetails postId={parseInt(id, 10)} />;
}

export default function PostDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PostDetailsContent params={params} />
    </Suspense>
  );
}

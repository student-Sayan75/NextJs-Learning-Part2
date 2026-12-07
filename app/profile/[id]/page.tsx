import { Suspense } from "react";

async function FetchDetails({ params }: { params: Promise<{ id: string }> }) {
  type Post = {
    id: number;
    title: string;
    body: string;
  };

  type Album = {
    id: number;
    title: string;
  };

  const { id } = await params;
  const userPosts = fetch(
    `https://jsonplaceholder.typicode.com/posts?userId=${id}&_limit=50`,
  ).then((res) => res.json());

  const userAlbum = fetch(
    `https://jsonplaceholder.typicode.com/albums?userId=${id}&_limit=50`,
  ).then((res) => res.json());

  const [userPostsData, userAlbumData] = await Promise.all([
    userPosts,
    userAlbum,
  ]);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4 text-center mt-5">
        Profile of User {id}
      </h1>

      <h2 className="text-xl font-bold mb-2">Posts</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {userPostsData.map((post: Post) => (
          <div className="p-2 border rounded-lg mb-2" key={post.id}>
            {post.title}
          </div>
        ))}
      </div>

      <h2 className="text-xl font-bold mb-2">Albums</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {userAlbumData.map((album: Album) => (
          <div className="p-2 border rounded-lg mb-2" key={album.id}>
            {album.title}
          </div>
        ))}
      </div>
    </div>
  );
}

export default async function ProfilePageDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <FetchDetails params={params} />
      </Suspense>
    </div>
  );
}

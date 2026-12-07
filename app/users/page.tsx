import { Suspense } from "react";

import Loading from "./loading";
import Author from "./Author";

async function UsersPhotos() {
  type UserPhoto = {
    id: number;
    url: string;
    title: string;
  };
  //fetching dummy data from jsonPlaceholder

  const data: UserPhoto[] = await fetch(
    "https://jsonplaceholder.typicode.com/photos?_limit=50",
  ).then((response) => response.json());

  // console.log(data);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4 text-center mt-5">Users Photos</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mx-10">
        {data.map((photo: UserPhoto) => (
          //card for each photo
          <div key={photo.id} className="p-4 border rounded-lg shadow-md">
            <img
              src={photo.url}
              alt={`Photo ${photo.id}`}
              width={100}
              height={100}
              className="rounded-lg"
            />
            <p className="font-semibold">{photo.title}</p>
            <p className="text-gray-500">User ID: {photo.id}</p>

            {/* sequential datafetching */}
            <div>
              See author details...{" "}
              <Suspense fallback={<p>Loading author details...</p>}>
                <Author authorid={photo.id} />
              </Suspense>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function userPhoto() {
  return (
    <Suspense fallback={<Loading />}>
      <UsersPhotos />
    </Suspense>
  );
}

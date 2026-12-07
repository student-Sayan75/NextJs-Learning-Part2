export type AuthorDetails = {
  id: number;
  name: string;
  email: string;
  username: string;
};

export default async function Author({ authorid }: { authorid: number }) {
  const author = await fetch(
    `https://jsonplaceholder.typicode.com/users/${authorid % 9}`,
  ).then((response) => response.json());

  if (!author) {
    return <p>Author details unavailable.</p>;
  }

  return (
    <div>
      <p>Author Name: {author.name}</p>
      <p>Author Email: {author.email}</p>
      <p>Author Username: {author.username}</p>
    </div>
  );
}

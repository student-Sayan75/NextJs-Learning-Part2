import { Suspense } from "react";
export const dynamicParams = true; //if the dynamicParams is set to true, then the generateStaticParams() will be ignored and the page will be rendered on the server side at runtime. If the dynamicParams is set to false, then the generateStaticParams() will be used to pre-render the page at build time. and for the other blogId we will get 404 page not found error. and if the dynamicParams is set to true, then the generateStaticParams() will be ignored and the page will be rendered on the server side at runtime. and for the other blogId we will get 404 page not found error.
export async function generateStaticParams() {
  return [{ blogId: "1" }, { blogId: "2" }, { blogId: "3" }];
}

export default async function blogdetailsPage({
  params,
}: {
  params: Promise<{ blogId: string }>;
}) {
  return (
    <Suspense fallback={<p>Loading blog...</p>}>
      <BlogDetails params={params} />
    </Suspense>
  );
}

async function BlogDetails({
  params,
}: {
  params: Promise<{ blogId: string }>;
}) {
  const { blogId } = await params;
  return (
    <div>
      <h1>Blog Details</h1>
      <p>Blog ID: {blogId}</p>
    </div>
  );
}

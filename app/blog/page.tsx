import Link from "next/link";

export default function BlogPage() {
  return (
    <div>
      <Link href="/blog/1">Product 1</Link>
      <Link href="/blog/2">Product 2</Link>
      <Link href="/blog/3">Product 3</Link>
    </div>
  );
}

//generateStaticParams() helps to pre-render dynamic routes at build time in Next.js. It allows you to specify which parameters should be used to generate static pages for dynamic routes. In this case, it generates static pages for blog posts with IDs 1, 2, and 3.

import { redirect } from "next/navigation";
export async function POST() {
  let isLoggedIn = false;
  if (isLoggedIn) {
    //this way we can redirect to another page in nextjs 13 api routes or page routes
    redirect("/view-posts");
    // redirect("api/users");
  }

  return Response.json({ message: "Unauthorized" }, { status: 401 });
}

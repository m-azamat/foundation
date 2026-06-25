import { cookies } from "next/headers";
import Navbar from "./Navbar";
import { UserType } from "@/types/UserType";

export default async function NavbarWrapper() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("session")?.value;
  let user: UserType | null = null;
  
  if (sessionCookie) {
    try { 
      user = JSON.parse(sessionCookie); 
    } catch { 
      user = null; 
    }
  }

  return <Navbar user={user} />;
}
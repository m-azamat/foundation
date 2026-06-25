import { UserType } from "@/types/UserType";
import { cookies } from "next/headers";
import ReportClient from "../components/ReportClient";

export default async function ReportPage() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("session")?.value
  if (!sessionCookie) return <div>Нужна авторизация</div>;

  const user: UserType = JSON.parse(sessionCookie)

  if(user?.role !== "Admin") {
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold text-red-600">Доступ запрещен</h1>
        <p>У вас недостаточно прав для просмотра этой страницы.</p>
      </div>
    )
  }

  return <ReportClient />;
}
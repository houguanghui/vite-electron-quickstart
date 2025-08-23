import { outLogin } from "@/services/ant-design-pro/api";
import { destroySession, getSession } from "@/utils/session.server";
import { redirect, unstable_RouterContextProvider } from "react-router";

export async function action({  }: { request: Request, context: unstable_RouterContextProvider }) {
  // const logout = 
  await outLogin()
  let sessionId = await getSession(document.cookie)
  document.cookie = await destroySession(sessionId)
  return redirect("/")
}
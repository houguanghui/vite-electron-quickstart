import { Outlet, redirect, unstable_MiddlewareFunction } from "react-router"
import { getSession } from "./utils/session.server";
import  { IntlProvider } from '@/components/IntlProvider'
import { localeInfo } from "./components/SelectLang/localeExports";
import "./App.css"
import { Spin } from "antd";


export function HydrateFallback() {
  return (
    <Spin size="large" style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh"}}/>
  );

  // return (
  //   <div id="loading-splash">
  //     <div id="loading-splash-spinner" />
  //     <p>加载中, 请稍后...</p>
  //   </div>
  // );
}

const authMiddleware: unstable_MiddlewareFunction<unknown> = async ({  }) => {
  
  // const pathname = new URL(request.url).pathname
  const session = await getSession(document.cookie)
  if (!!!session.get("accessToken")) {
    throw redirect("/user/login");
  }
}
export const unstable_middleware = [authMiddleware];

function App() {
  return (
    <IntlProvider messages={localeInfo} locale="zh-CN">
      <Outlet />
    </IntlProvider>
  )
}

export default App

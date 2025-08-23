
import {
  createHashRouter,
  RouterProvider,
} from "react-router";

import React from "react";
import ReactDOM from "react-dom/client";
import routes from "./routes";
import { unstable_RouterContextProvider } from "react-router";

// const authMiddleware: unstable_MiddlewareFunction<unknown> = async ({ context }) => {
//   const user = (await currentUser());
//   console.log(user)
//   if (!user) {
//     throw redirect("/login");
//   }
//   context.set(userContext, user.data);
// }

// const router = createHashRouter(
//   pageRoutes(1 , 6, {unstable_middleware: [authMiddleware]})
//     .concat([
//       {
//         path: "/app",
//         element: <App/>,
//       }
//     ])
// // );
// {
//   unstable_getContext: () => {
//     let context = new unstable_RouterContextProvider();
//     return context;
//   }
// }
const router = createHashRouter(routes(),)

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router = {router}  />,
  </React.StrictMode>,
);

// Use contextBridge
window.ipcRenderer.on('main-process-message', (_event, message) => {
  console.log(message)
})

import { HydrateFallback } from "@/App";
import { RouteObject } from "react-router";
import App, {unstable_middleware} from "@/App"

export default (): RouteObject[] => [
  {
    Component: App,
    HydrateFallback: HydrateFallback,
    unstable_middleware: unstable_middleware,
    children: [
      {
        lazy: {
          Component: async() =>
            (await import("@/layouts/UserLayout")).default,
          loader: async() =>
            (await import("@/layouts/UserLayout")).loader,
        },
        children: [
          {
            path: "/*",
            lazy: {
              Component: async() =>
                (await import("@/views/Welcome")).default,
              loader: async() =>
                (await import("@/views/Welcome")).loader,
            }
          },
          {
            path: "/list",
            lazy: {
              Component: async() =>
                (await import("@/views/table-list")).default,
            }
          }
        ]
      },
    ],
  },
  {
    path: "/user",
    HydrateFallback: HydrateFallback,
    children: [
      {
        path: "login",
        lazy: {
          Component: async () => 
            (await import("@/views/user/login")).default,
          loader: async () => 
            (await import("@/views/user/login")).loader,
          action: async () => 
            (await import("@/views/user/login")).action,
        }
      },
      {
        path: "logout",
        lazy: {
          action: async () => 
            (await import("@/views/user/logout")).action,
        }
      }
    ]
  }
  ,
]
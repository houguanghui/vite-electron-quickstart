import { createCookieSessionStorage } from "react-router";
import { createCookie } from "react-router";
export const prefs = createCookie("prefs");

type SessionData = {
  accessToken: string;
};

type SessionFlashData = {
  error: string;
};
// clientLoader clientAction
const { getSession, commitSession, destroySession } =
  createCookieSessionStorage<SessionData, SessionFlashData>(
    {
      // a Cookie from `createCookie` or the CookieOptions to create one
      cookie: {
        name: "__session",

        // all of these are optional
        // Expires can also be set (although maxAge overrides it when used in combination).
        // Note that this method is NOT recommended as `new Date` creates only one date on each server deployment, not a dynamic date in the future!
        //
        // expires: new Date(Date.now() + 60_000),
        // httpOnly: true 限制JS访问cookie
        httpOnly: false,
        maxAge: 24 * 60 * 60 * 1000,
        path: "/",
        sameSite: "lax",
        secrets: ["s3cret1"],
        secure: true,
      },
    },
  );

export { getSession, commitSession, destroySession };
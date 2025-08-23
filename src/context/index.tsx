import { createContext } from "react";
import { unstable_createContext } from "react-router";

export const loginResultContext = unstable_createContext<API.LoginResult | null>(null)

export const LangContext = createContext<LOCALES.Lange>("zh-CN");
type Dispatch<A> = (value: A) => void;
export const LangDispatchContext = createContext<Dispatch<LOCALES.Lange>>((v:LOCALES.Lange)=>v);
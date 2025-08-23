import bnBD0 from 'antd/es/locale/bn_BD';
import lang_bnBD0 from "@/locales/bn-BD";
import enUS0 from 'antd/es/locale/en_US';
import lang_enUS0 from "@/locales/en-US";
import faIR0 from 'antd/es/locale/fa_IR';
import lang_faIR0 from "@/locales/fa-IR";
import idID0 from 'antd/es/locale/id_ID';
import lang_idID0 from "@/locales/id-ID";
import jaJP0 from 'antd/es/locale/ja_JP';
import lang_jaJP0 from "@/locales/ja-JP";
import ptBR0 from 'antd/es/locale/pt_BR';
import lang_ptBR0 from "@/locales/pt-BR";
import zhCN0 from 'antd/es/locale/zh_CN';
import lang_zhCN0 from "@/locales/zh-CN";
import zhTW0 from 'antd/es/locale/zh_TW';
import lang_zhTW0 from "@/locales/zh-TW";
import { createContext } from 'react';

export const LangContext = createContext<LOCALES.Lange>("zh-CN");
type Dispatch<A> = (value: A) => void;
export const LangDispatchContext = createContext<Dispatch<LOCALES.Lange>>((v:LOCALES.Lange)=>v);

const flattenMessages=(
  nestedMessages: Record<string, any>,
  prefix = '',
) => {
  return Object.keys(nestedMessages).reduce(
    (messages: Record<string, any>, key) => {
      const value = nestedMessages[key];
      const prefixedKey = prefix ? `${prefix}.${key}` : key;
      if (typeof value === 'string') {
        messages[prefixedKey] = value;
      } else {
        Object.assign(messages, flattenMessages(value, prefixedKey));
      }
      return messages;
    },
    {},
  );
}

export const localeInfo: {[key: string]: {messages:{[key:string]:string}}&any} = {
  'bn-BD': {
    messages: {
      ...flattenMessages(lang_bnBD0),
    },
    locale: 'bn-BD',
    antd: {
      ...bnBD0,
    },
    momentLocale: 'bn-bd',
  },
  'en-US': {
    messages: {
      ...flattenMessages(lang_enUS0),
    },
    locale: 'en-US',
    antd: {
      ...enUS0,
    },
    momentLocale: 'en',
  },
  'fa-IR': {
    messages: {
      ...flattenMessages(lang_faIR0),
    },
    locale: 'fa-IR',
    antd: {
      ...faIR0,
    },
    momentLocale: 'fa',
  },
  'id-ID': {
    messages: {
      ...flattenMessages(lang_idID0),
    },
    locale: 'id-ID',
    antd: {
      ...idID0,
    },
    momentLocale: 'id',
  },
  'ja-JP': {
    messages: {
      ...flattenMessages(lang_jaJP0),
    },
    locale: 'ja-JP',
    antd: {
      ...jaJP0,
    },
    momentLocale: 'ja',
  },
  'pt-BR': {
    messages: {
      ...flattenMessages(lang_ptBR0),
    },
    locale: 'pt-BR',
    antd: {
      ...ptBR0,
    },
    momentLocale: 'pt-br',
  },
  'zh-CN': {
    messages: {
      ...flattenMessages(lang_zhCN0),
    },
    locale: 'zh-CN',
    antd: {
      ...zhCN0,
    },
    momentLocale: 'zh-cn',
  },
  'zh-TW': {
    messages: {
      ...flattenMessages(lang_zhTW0),
    },
    locale: 'zh-TW',
    antd: {
      ...zhTW0,
    },
    momentLocale: 'zh-tw',
  },
};

/**
 * 获取语言列表
 * @returns string[]
 */
export const getAllLocales = () => Object.keys(localeInfo);


import { createContext, ReactNode, useContext, useState } from 'react'
import { IntlProvider as Provider } from 'react-intl'

type IntlProviderProps = {
  locale: string;
  messages: Record<string, {messages: {[key:string]:string}}&any>;
}

type IntlContextProps = {
  locale: string;
  setLocal: React.Dispatch<React.SetStateAction<string>>
}

const IntlContext = createContext<IntlContextProps | null>(null);

export const useIntl = () => {
  return useContext(IntlContext)
}

export const IntlProvider = ({locale: iniLocale, messages, children}: IntlProviderProps & {children: ReactNode}) => {
  const [locale, setLocal] = useState<string>(iniLocale);

  return (
    <>
      <IntlContext.Provider value={{locale, setLocal}}>
        <Provider locale={locale} messages={messages[locale].messages}>
          {children}
        </Provider>
      </IntlContext.Provider>
    </>
  )
}
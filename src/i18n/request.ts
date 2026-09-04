import {getRequestConfig} from "next-intl/server";

export default getRequestConfig(async ({requestLocale}) => {
  let locale = await requestLocale;

  if (!locale || !["fa", "en", "ar"].includes(locale)) {
    locale = "fa";
  }

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
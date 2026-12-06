import { renderToStaticMarkup } from "react-dom/server";
import { FaqList, faqJsonLd } from "./faq";
import { InstallButtons } from "./install-buttons";

export function renderSlots(): Record<string, string> {
  return {
    "install-buttons": renderToStaticMarkup(<InstallButtons />),
    faq: renderToStaticMarkup(<FaqList />),
    "faq-jsonld": faqJsonLd(),
  };
}

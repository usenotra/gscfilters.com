import { renderToStaticMarkup } from "react-dom/server";
import { InstallButtons } from "./install-buttons";

export function render() {
  return renderToStaticMarkup(<InstallButtons />);
}

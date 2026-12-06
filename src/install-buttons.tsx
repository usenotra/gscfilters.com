import { Button } from "@/components/button/components/button";

const stores = [
  {
    label: "Add to Chrome",
    browser: "chrome",
    href: "https://chromewebstore.google.com/detail/search-console-saved-filt/opmkhaocjoedffbfkaefjojlmbpcmkfd",
    logo: "/images/chrome.svg",
  },
  {
    label: "Add to Firefox",
    browser: "firefox",
    href: "https://addons.mozilla.org/en-US/firefox/addon/search-console-saved-filters/",
    logo: "/images/firefox.svg",
  },
];

export function InstallButtons() {
  return (
    <div className="mt-7 flex flex-wrap justify-center gap-2">
      {stores.map((store) => (
        <Button
          key={store.href}
          nativeButton={false}
          role="link"
          render={<a href={store.href} data-track="install_clicked" data-browser={store.browser} />}
          size="lg"
          className="h-10 gap-1 px-2.5 text-xs font-semibold no-underline min-[361px]:gap-1.5 min-[361px]:px-3 min-[361px]:text-[0.8125rem] min-[441px]:h-11 min-[441px]:gap-2 min-[441px]:px-4 min-[441px]:text-[0.9375rem]"
        >
          <img src={store.logo} width={18} height={18} alt="" className="size-4 min-[441px]:size-[18px]" />
          {store.label}
        </Button>
      ))}
    </div>
  );
}

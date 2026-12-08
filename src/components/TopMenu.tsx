import { CoverNav } from "@/components/CoverNav";
import { MobilePageNav } from "@/components/MobilePageNav";
import type { Locale, Messages } from "@/lib/i18n";

type TopMenuProps = {
  currentLang: Locale;
  /** "" (cover), "chef", "sommaire" or ingredient slug */
  currentPath: string;
  currentIndex: number;
  t: Messages;
  darkBackground?: boolean;
};

function buildHref(lang: Locale, path: string) {
  return path ? `/${lang}/${path}` : `/${lang}`;
}

export function TopMenu({
  currentLang,
  currentPath,
  currentIndex,
  t,
  darkBackground,
}: TopMenuProps) {
  const frHref = buildHref("fr", currentPath);
  const enHref = buildHref("en", currentPath);

  return (
    <>
      <CoverNav
        lang={currentLang}
        menuLabel={t.signpost.open}
        closeLabel={t.nav.close}
        chef={{
          href: `/${currentLang}/chef`,
          label: t.nav.chef,
          current: currentPath === "chef",
        }}
        menu={{
          href: `/${currentLang}/sommaire`,
          label: "LE MENU",
          current: currentPath === "sommaire",
        }}
        frHref={frHref}
        enHref={enHref}
        currentLang={currentLang}
        darkBackground={darkBackground}
      />
      {currentPath !== "" && currentPath !== "chef" && (
        <MobilePageNav
          currentIndex={currentIndex}
          lang={currentLang}
          t={t}
          darkBackground={darkBackground}
        />
      )}
    </>
  );
}

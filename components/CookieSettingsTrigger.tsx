"use client";

const COOKIE_SETTINGS_EVENT = "baypw-open-cookie-settings";

export function CookieSettingsTrigger() {
  function handleClick(e: React.MouseEvent) {
    e.preventDefault();
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent(COOKIE_SETTINGS_EVENT));
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="text-white/80 hover:text-white hover:underline text-[11px] cursor-pointer bg-transparent border-0 p-0 font-inherit"
    >
      Privatsphäre-Einstellungen ändern
    </button>
  );
}

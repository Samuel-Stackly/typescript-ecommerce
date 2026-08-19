import { useState } from "react";
import { Phone, ChevronDown } from "lucide-react";

const languages = [
  { code: "en", label: "Eng", flag: "🇺🇸" },
  { code: "de", label: "German", flag: "🇩🇪" },
  { code: "fr", label: "French", flag: "🇫🇷" },
];

export default function TopBar() {
  const [language, setLanguage] = useState(languages[0]);
  const [langOpen, setLangOpen] = useState(false);

  return (
    <div className="hidden border-b border-gray-100 bg-white text-sm text-gray-600 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-300 md:block">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2.5">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-500 dark:bg-gray-800 dark:text-gray-400">
            Hotline 24/7
          </span>
          <a
            href="tel:+0253886251"
            className="flex items-center gap-1 font-semibold text-gray-800 dark:text-gray-100"
          >
            <Phone size={14} className="text-brand-500" />
            (025) 3886 25 16
          </a>
        </div>

        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-brand-600 dark:hover:text-brand-400">
            Sell on Swoo
          </a>
          <a href="#" className="hover:text-brand-600 dark:hover:text-brand-400">
            Order Tracking
          </a>

          <button className="flex items-center gap-1">
            USD <ChevronDown size={14} />
          </button>

          <div
            className="relative"
            onMouseEnter={() => setLangOpen(true)}
            onMouseLeave={() => setLangOpen(false)}
          >
            <button
              type="button"
              className="flex items-center gap-1.5"
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              onClick={() => setLangOpen((open) => !open)}
            >
              <span aria-hidden>{language.flag}</span>
              {language.label}
              <ChevronDown size={14} />
            </button>

            {langOpen && (
              <div className="absolute right-0 top-full z-30 min-w-[140px] pt-2">
                <ul
                  role="listbox"
                  className="rounded-xl border border-gray-100 bg-white py-1 shadow-lg dark:border-gray-800 dark:bg-gray-900"
                >
                  {languages.map((lang) => (
                    <li key={lang.code}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={language.code === lang.code}
                        onClick={() => {
                          setLanguage(lang);
                          setLangOpen(false);
                        }}
                        className={`flex w-full items-center gap-2 px-3 py-2 text-left text-sm hover:bg-gray-50 hover:text-brand-600 dark:hover:bg-gray-800 dark:hover:text-brand-400 ${
                          language.code === lang.code
                            ? "font-semibold text-brand-600 dark:text-brand-400"
                            : "text-gray-700 dark:text-gray-200"
                        }`}
                      >
                        <span aria-hidden>{lang.flag}</span>
                        {lang.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

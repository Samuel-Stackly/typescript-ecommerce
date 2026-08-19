import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronDown,
  Heart,
  User,
  ShoppingCart,
  Menu,
  X,
  Moon,
  Sun,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";

type NavChild = { label: string; to: string };

type NavItem = {
  label: string;
  to?: string;
  children?: NavChild[];
};

const navLinks: NavItem[] = [
  { label: "Homes", to: "/" },
  {
    label: "Pages",
    children: [
      { label: "About", to: "/about" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    label: "Products",
    children: [
      { label: "Products", to: "/shop" },
      { label: "Single Product", to: "/product" },
      { label: "Single Product Pay", to: "/product-checkout" },
    ],
  },
  { label: "Contact", to: "/contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  return (
    <header className="bg-white dark:bg-gray-950">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:gap-6 sm:px-6">
        <Link to="/" className="flex min-w-0 items-center gap-2 shrink-0">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 12c0-4.4 3.6-8 8-8s8 3.6 8 8-3.6 8-8 8"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-extrabold tracking-tight text-gray-900 dark:text-white">
              SWOO
            </span>
            <span className="block text-[11px] font-semibold tracking-wide text-gray-500 dark:text-gray-400">
              TECH MART
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-semibold text-gray-800 dark:text-gray-100 lg:flex">
          {navLinks.map((link) =>
            link.children ? (
              <div key={link.label} className="group relative">
                <button
                  type="button"
                  className="flex items-center gap-1 hover:text-brand-600 dark:hover:text-brand-400"
                >
                  {link.label}
                  <ChevronDown size={14} className="text-gray-400" />
                </button>
                <div className="invisible absolute left-0 top-full z-30 min-w-[200px] pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="rounded-xl border border-gray-100 bg-white py-2 shadow-lg dark:border-gray-800 dark:bg-gray-900">
                    {link.children.map((child) => (
                      <Link
                        key={child.to + child.label}
                        to={child.to}
                        className="block px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-brand-600 dark:text-gray-200 dark:hover:bg-gray-800 dark:hover:text-brand-400"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={link.label}
                to={link.to!}
                className="flex items-center gap-1 hover:text-brand-600 dark:hover:text-brand-400"
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              role="switch"
              aria-checked={theme === "dark"}
              aria-label={
                theme === "light" ? "Switch to dark mode" : "Switch to light mode"
              }
              onClick={toggleTheme}
              className="relative inline-flex h-8 w-14 shrink-0 items-center rounded-full bg-gray-200 p-1 transition-colors dark:bg-gray-700"
            >
              <span
                className={`h-6 w-6 rounded-full bg-white shadow-sm transition-transform ${
                  theme === "dark" ? "translate-x-6" : "translate-x-0"
                }`}
              />
            </button>
            {theme === "light" ? (
              <Sun size={16} className="text-amber-500" />
            ) : (
              <Moon size={16} className="text-gray-100" />
            )}
          </div>

          <button
            type="button"
            aria-label="Wishlist"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition hover:bg-brand-50 hover:text-brand-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 sm:h-10 sm:w-10"
          >
            <Heart size={17} />
          </button>

          {user ? (
        <div className="hidden items-center gap-2 sm:flex">
        <Link
         to="/profile/account-info"
      className="flex items-center gap-2"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-300">
        <User size={18} />
      </span>

      <span className="text-xs leading-tight text-gray-500 dark:text-gray-400">
        WELCOME
        <span className="block text-sm font-bold text-gray-900 dark:text-white">
          {user.firstName} {user.lastName}
        </span>
      </span>
    </Link>

    <button
      onClick={logout}
      className="text-xs font-semibold text-red-500 hover:text-red-600"
    >
      Logout
    </button>
  </div>
) : (
  <Link
    to="/login"
    className="hidden items-center gap-2 sm:flex"
  >
    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-300">
      <User size={18} />
    </span>

    <span className="text-xs leading-tight text-gray-500 dark:text-gray-400">
      WELCOME
      <span className="block text-sm font-bold text-gray-900 dark:text-white">
        Log in / Register
      </span>
    </span>
  </Link>
)}

          <Link to="/cart" aria-label="Cart" className="flex items-center">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition hover:bg-brand-50 hover:text-brand-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 sm:h-10 sm:w-10">
              <ShoppingCart size={17} />
            </span>
          </Link>

          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((o) => !o)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300 lg:hidden sm:h-10 sm:w-10"
          >
            {menuOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-1 border-t border-gray-100 px-6 py-3 text-sm font-semibold text-gray-800 dark:border-gray-800 dark:text-gray-100 lg:hidden">
          {navLinks.map((link) =>
            link.children ? (
              <div key={link.label} className="flex flex-col">
                <span className="px-2 py-2 text-gray-500 dark:text-gray-400">
                  {link.label}
                </span>
                {link.children.map((child) => (
                  <Link
                    key={child.to + child.label}
                    to={child.to}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-lg px-4 py-2 font-medium hover:bg-gray-50 dark:hover:bg-gray-800"
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            ) : (
              <Link
                key={link.label}
                to={link.to!}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-2 py-2 hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                {link.label}
              </Link>
            )
          )}
        </nav>
      )}
    </header>
  );
}

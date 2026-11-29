import Link from "next/link";
import { getCurrentUser } from "@/lib/dal";
import {
  NavLinks,
  SignOutButton,
  UserProfileBadge,
} from "@/components/sign-out-button";
import { ThemeToggle } from "@/components/theme-provider";

// Server Component: đọc session để biết đã đăng nhập hay chưa
export async function SiteHeader() {
  const user = await getCurrentUser();

  return (
    <header className="flex flex-wrap items-center gap-4 border-b px-6 py-3.5">
      <Link href="/" className="flex items-center gap-2.5 font-extrabold tracking-tight">
        {/* Logo mẫu 06: Chữ FN cách điệu kết hợp mũi tên tăng trưởng */}
        <svg
          className="h-9 w-12 shrink-0"
          viewBox="0 0 88 64"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="fnHeaderGrad"
              x1="22"
              y1="56"
              x2="76"
              y2="4"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#059669" />
              <stop offset="55%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#6EE7B7" />
            </linearGradient>
          </defs>
          <path
            d="M4 16H38L32.5 25.5H16V32.5H28.5L23 42H16V56H4V16Z"
            fill="currentColor"
          />
          <path d="M35 56L43.5 41V56H35Z" fill="currentColor" />
          <path
            d="M44.5 41L56.5 53V37.5L68 21V56H56.5L44.5 44V41Z"
            fill="currentColor"
          />
          <path
            d="M21 56L43.5 17L55.5 31.5L67.5 14L61.5 11.5L78 4L77.5 21.5L71.5 18L55.5 42L43.5 27.5L29.5 56H21Z"
            fill="url(#fnHeaderGrad)"
          />
        </svg>
        <span className="leading-tight">
          Finance
          <br />
          Planner
        </span>
      </Link>
      {user ? (
        <>
          <NavLinks />
          <div className="ml-auto flex flex-wrap items-center gap-2.5">
            <UserProfileBadge name={user.name} email={user.email} />
            <ThemeToggle />
            <SignOutButton />
          </div>
        </>
      ) : (
        <nav className="ml-auto flex items-center gap-3 text-sm">
          <ThemeToggle />
          <Link href="/login" className="rounded-lg border px-3 py-1.5">
            Đăng nhập
          </Link>
          <Link href="/register" className="btn-primary rounded-lg border px-3 py-1.5">
            Đăng ký
          </Link>
        </nav>
      )}
    </header>
  );
}
"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { clearSession, loadSession, AuthUser } from "@/lib/auth";
import { Menu, X, LogOut } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    setUser(loadSession());
  }, [pathname]);

  const handleLogout = () => {
    if (!confirm("Are you sure you want to sign out?")) return;
    clearSession();
    router.push("/login");
  };

  const publicLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/features", label: "Features" },
    { href: "/solution", label: "Solution" },
    { href: "/for-hospital", label: "For Hospital" },
    { href: "/insurance-companies", label: "Insurance Companies" },
  ];
  const links = user
    ? [
        { href: "/dashboard", label: "Dashboard" },
        { href: "/review", label: "New Review" },
        { href: "/pricing", label: "Pricing" },
        { href: "/about", label: "About" },
        { href: "/contact", label: "Contact" },
      ]
    : publicLinks;

  return (
    <nav className="sticky top-0 w-full z-50 bg-white shadow-sm">
      <div className="section-container">
        <div className="flex items-center justify-between h-20">
          <Link href={user ? "/dashboard" : "/"} className="flex-shrink-0">
            <Image
              src="/images/medreview24-logo.png"
              alt="MedReview24"
              width={196}
              height={41}
              priority
              className="w-40 sm:w-49 h-auto"
            />
          </Link>

          <div className="hidden xl:flex space-x-8">
            {links.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`relative font-medium transition-colors ${active ? "text-primary" : "text-gray-500 hover:text-primary"}`}
                >
                  {l.label}
                  <span
                    className={`absolute left-0 -bottom-1 h-[2px] w-full bg-primary rounded-full transition-transform duration-300 ${active ? "scale-x-100" : "scale-x-0"}`}
                  />
                </Link>
              );
            })}
          </div>

          <div className="hidden xl:flex items-center space-x-6">
            {user ? (
              <>
                <span className="text-sm text-gray-500">{user.name}</span>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 text-red-600 hover:text-red-700 font-medium"
                >
                  <LogOut size={16} />
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-[#1E293B] font-medium hover:text-primary transition-colors"
                >
                  Login
                </Link>
                <Link
                  href="/get-started"
                  className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-full font-medium transition-colors shadow-sm"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          <button
            className="xl:hidden p-2 text-[#1E293B] hover:text-primary transition-colors"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="xl:hidden bg-white border-t border-gray-100 px-6 py-5 flex flex-col gap-4">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`font-medium ${pathname === l.href ? "text-primary" : "text-gray-600 hover:text-primary"}`}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          {user ? (
            <button onClick={handleLogout} className="text-left text-red-600 font-medium">
              Sign Out
            </button>
          ) : (
            <>
              <Link href="/login" className="font-medium text-[#1E293B]" onClick={() => setOpen(false)}>
                Login
              </Link>
              <Link
                href="/get-started"
                className="bg-primary text-white text-center px-6 py-3 rounded-full font-medium"
                onClick={() => setOpen(false)}
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

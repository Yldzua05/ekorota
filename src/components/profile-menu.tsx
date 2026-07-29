"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { logout } from "@/app/auth/actions";

type ProfileMenuProps = {
  displayName: string;
  email: string;
  initials: string;
};

export function ProfileMenu({
  displayName,
  email,
  initials,
}: ProfileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function closeOnOutsideClick(event: MouseEvent) {
      if (!menuRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  return (
    <div className="profile-menu" ref={menuRef}>
      <button
        className="profile-menu-trigger"
        type="button"
        aria-label="Profil menüsünü aç"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((current) => !current)}
      >
        <span className="profile-menu-avatar" aria-hidden="true">
          {initials}
        </span>
        <span className="profile-menu-status" aria-hidden="true" />
      </button>

      {isOpen ? (
        <div className="profile-menu-panel" role="menu">
          <div className="profile-menu-summary">
            <span className="profile-menu-eyebrow">EkoRota hesabı</span>
            <span
              className="profile-menu-avatar profile-menu-avatar-large"
              aria-hidden="true"
            >
              {initials}
            </span>
            <strong className="profile-menu-name">{displayName}</strong>
            <span className="profile-menu-email">{email}</span>
          </div>

          <div className="profile-menu-actions">
            <Link
              className="profile-menu-action"
              href="/hesap"
              role="menuitem"
              onClick={() => setIsOpen(false)}
            >
              <span className="profile-menu-action-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="8" r="3.25" />
                  <path d="M5.5 19c.8-3.4 3-5.1 6.5-5.1s5.7 1.7 6.5 5.1" />
                </svg>
              </span>
              <span>Hesabım</span>
              <span aria-hidden="true">→</span>
            </Link>

            <form action={logout}>
              <button
                className="profile-menu-action profile-menu-logout"
                type="submit"
                role="menuitem"
              >
                <span className="profile-menu-action-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M10 5H5.5v14H10" />
                    <path d="m14 8 4 4-4 4M8 12h10" />
                  </svg>
                </span>
                <span>Güvenli çıkış</span>
                <span aria-hidden="true">→</span>
              </button>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}

"use client";

import type { ReactNode } from "react";

import { SELECT_ROLE_EVENT, type SelectRoleDetail } from "@/lib/waitlist/events";
import type { Role } from "@/lib/waitlist/schema";

type JoinLinkProps = {
  role?: Role;
  className?: string;
  children: ReactNode;
};

/**
 * A plain link to the waitlist form. Without JavaScript it still jumps to the
 * form. With JavaScript it also preselects a role and moves focus into the
 * form, so keyboard and screen reader users land where the action is.
 */
export function JoinLink({ role, className, children }: JoinLinkProps) {
  const href = role ? `?role=${role}#join` : "#join";
  return (
    <a
      href={href}
      className={className}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) {
          return;
        }
        event.preventDefault();
        window.dispatchEvent(
          new CustomEvent<SelectRoleDetail | undefined>(SELECT_ROLE_EVENT, {
            detail: role ? { role } : undefined,
          }),
        );
      }}
    >
      {children}
    </a>
  );
}

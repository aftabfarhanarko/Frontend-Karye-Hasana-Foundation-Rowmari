"use client";

import { useSyncExternalStore } from "react";
import type { AdminUser } from "@/lib/api/admin";
import { getCsrfToken } from "@/services/api";
import { useGetAdminMeQuery } from "@/store/redux/kjfrApi";

const emptySubscribe = () => () => {};

export function getAdminAvatarUrl(admin: AdminUser | null): string {
  if (!admin) return "/images/avatar-placeholder.svg";
  return admin.avatarUrl ?? admin.photoUrl ?? admin.imageUrl ?? "/images/avatar-placeholder.svg";
}

export function useOptionalAdminSession() {
  const hasSessionHint = useSyncExternalStore(
    emptySubscribe,
    () => Boolean(getCsrfToken()),
    () => false,
  );

  const { data: admin } = useGetAdminMeQuery(undefined, {
    skip: !hasSessionHint,
  });

  return {
    admin: admin ?? null,
    isLoggedIn: Boolean(admin),
  };
}

import type { ReactNode } from "react";

export type NavItem = {
  label: string;
  href: string;
  children?: NavItem[];
};

export interface HeaderProps {
  items: NavItem[];
  logo: ReactNode;
  chat: ReactNode;
}
import type { ButtonHTMLAttributes } from "react";

export interface AddButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  loading?: boolean;
}

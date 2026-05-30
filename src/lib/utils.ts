import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Merges Tailwind CSS class strings, resolving conflicts via `tailwind-merge`
 * and filtering falsy values via `clsx`.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

import { clsx, type ClassValue } from 'clsx'
import * as twMerge from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  // @ts-ignore
  const merge = twMerge.twMerge || twMerge.default?.twMerge || twMerge
  return typeof merge === 'function' ? merge(clsx(inputs)) : clsx(inputs)
}

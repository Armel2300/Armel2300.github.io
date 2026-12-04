/**
 * Concatène des classes conditionnelles sans dépendance supplémentaire.
 */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter((value): value is string => typeof value === 'string').join(' ');
}

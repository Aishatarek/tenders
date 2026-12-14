const ARABIC_MARKS = /[ً-ٰٟـ]/g; // tashkeel, dagger alef, tatweel
const ARABIC_INDIC_DIGITS = /[٠-٩]/g;
const WHITESPACE = /\s+/g;

/**
 * Canonical form used on both sides of a search comparison: case-folded,
 * whitespace-collapsed, and with common Arabic spelling variants unified
 * (alef forms, yaa/alef maqsura, taa marbuta, diacritics, Arabic-Indic digits).
 */
export function normalizeSearchText(text: string): string {
  return text
    .normalize("NFKC")
    .toLowerCase()
    .replace(ARABIC_MARKS, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(ARABIC_INDIC_DIGITS, (digit) =>
      String(digit.charCodeAt(0) - 0x0660),
    )
    .replace(WHITESPACE, " ")
    .trim();
}

export function tokenizeSearch(text: string): string[] {
  const normalized = normalizeSearchText(text);
  return normalized === "" ? [] : normalized.split(" ");
}

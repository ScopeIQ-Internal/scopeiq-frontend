export interface PolicySection {
  id: string;
  title: string;
  /** Plain paragraphs, shown before the list. */
  paragraphs?: readonly string[];
  /** Bullet points; each item may start with a bold label ending in a colon. */
  items?: readonly string[];
}

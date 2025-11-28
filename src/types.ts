export const CONTENT_TYPES = {
  Twitter: 'twitter',
  Youtube: 'youtube',
  Document: 'document',
  Link: 'link',
} as const;

export type ContentType = (typeof CONTENT_TYPES)[keyof typeof CONTENT_TYPES];

export interface Tag {
  id: string;
  label: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  link?: string;
  type: ContentType;
  tags: string[];
  date: string;
}

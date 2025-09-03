export interface Book {
  id: string;
  title: string;
  author: string;
  cover?: string;
  status: "READING" | "FINISHED" | "WISHLIST";
  progress: number;
  tags: string[];
}

export type BookStatus = "READING" | "FINISHED" | "WISHLIST";

export interface BookFormData {
  title: string;
  author: string;
  cover: string;
  status: BookStatus;
  progress: number;
  tags: string;
}

export interface ViewMode {
  type: "grid" | "list";
}

export interface FilterState {
  search: string;
  status: BookStatus | "ALL";
}

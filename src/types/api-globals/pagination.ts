export interface Pagination_Request {
  page?: number;
  limit?: number;
  sortBy?: `${string}:${SortingDirection}`[];
  searchBy?: string[];
  search?: string;
  select?: string[];
  filter?: Record<string, `${FilterOperator}:${string}`[]>;
  withDeleted?: boolean;
}

export interface Pagination_Response {
  meta: {
    itemsPerPage: number;
    totalItems: number;
    currentPage: number;
    totalPages: number;
    sortBy: [string, SortingDirection][];
    searchBy?: string[];
    search?: string;
    select?: string[];
    filter?: Record<string, `${FilterOperator}:${string}` | `${FilterOperator}:${string}`[]>;
  };
  links: {
    first?: string;
    previous?: string;
    current: string;
    next?: string;
    last?: string;
  };
}

export type SortingDirection = "ASC" | "DESC";

export type FilterOperator = "$eq" | "$gt" | "$gte" | "$in" | "$null" | "$lt" | "$lte" | "$btw" | "$ilike" | "$sw" | "$contains" | "$not" | "$and" | "$or";

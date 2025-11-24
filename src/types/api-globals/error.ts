export interface APIError {
  message: string;
  code: string;
  status: number;
  details: Record<string, string | string[]> | null;
  timestamp: string;
  path: string;
  method: string;
}

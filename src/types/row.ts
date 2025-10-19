import type { EStatus } from "../utils/generate";

export type TRow = {
  id: string;
  name: string;
  language: string;
  bio: string;
  version: number;
  state: EStatus;
  createdDate: string;
  idx: number;        
};

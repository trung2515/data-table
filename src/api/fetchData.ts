import api from './axios';
import type { TRow } from '../types/row';
import { genState } from "../utils/generate";


type TRaw = {
  name: string;
  language: string;
  id: string;
  bio: string;
  version: number;
};

const ENDPOINT = 'json-dummy-data/5MB.json';
const now = new Date().toISOString();
export async function fetchAndNormalize(): Promise<TRow[]> {
  const { data } = await api.get<TRaw[]>(ENDPOINT);
  return data.map((r, index) => ({
    ...r,
    idx: index,
    state: genState(),
    createdDate:now,
  }));
}

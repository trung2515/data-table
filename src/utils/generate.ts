export enum EStatus {
  Processing = 'processing',
  Pending = 'pending',
  Success = 'success',
  Error = 'error',
}

export function genState(): EStatus {
  const values = Object.values(EStatus) as EStatus[];
  const i = Math.floor(Math.random() * values.length);
  return values[i];
}

export type TApiErrorPayload = {
  message: string;
  status?: number | string | null;
  url?: string | null;
  raw?: any;
  timestamp?: string;
};

type Listener = (payload: TApiErrorPayload) => void;

const listeners = new Set<Listener>();

export const onError = (listener: Listener): (() => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const notifyError = (payload: TApiErrorPayload) => {
  const p = { ...payload, timestamp: new Date().toISOString() };
  listeners.forEach((l) => {
    try { l(p); } catch (e) {}
  });
};

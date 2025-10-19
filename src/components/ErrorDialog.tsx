import { useEffect, useState } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography } from '@mui/material';
import { onError, TApiErrorPayload } from '../services/errorService';

export default function ErrorDialogSimple() {
  const [open, setOpen] = useState(false);
  const [payload, setPayload] = useState<TApiErrorPayload | null>(null);

  useEffect(() => {
    const unSub = onError((p) => {
      setPayload(p);
      setOpen(true);
    });
    return unSub;
  }, []);

  const handleClose = () => {
    setOpen(false);
    setPayload(null);
  };

  if (!payload) return null;

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="xs" fullWidth>
      <DialogTitle>{`Lỗi API ${payload.status ? `(${payload.status})` : ''}`}</DialogTitle>

      <DialogContent dividers>
        <Typography variant="body1" gutterBottom>
          {payload.message}
        </Typography>

        {payload.url && (
          <Typography variant="body2" color="text.secondary">
            URL: {payload.url}
          </Typography>
        )}
      </DialogContent>

      <DialogActions>
        <Button onClick={handleClose}>Đóng</Button>
      </DialogActions>
    </Dialog>
  );
}

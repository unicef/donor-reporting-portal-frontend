import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { Alert, Button, Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';

const DISMISS_KEY_PREFIX = 'drp.banner.dismissed:';

export function getBannerDismissKey(message) {
  return `${DISMISS_KEY_PREFIX}${message}`;
}

export function isBannerDismissed(message) {
  try {
    return sessionStorage.getItem(getBannerDismissKey(message)) === '1';
  } catch {
    return false;
  }
}

export function dismissBannerMessage(message) {
  try {
    sessionStorage.setItem(getBannerDismissKey(message), '1');
  } catch {
    // Ignore storage failures; the dialog still closes for this view.
  }
}

export default function ConfigBannerDialog({ message }) {
  const normalized = typeof message === 'string' ? message.trim() : '';
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!normalized) {
      setOpen(false);
      return;
    }
    setOpen(!isBannerDismissed(normalized));
  }, [normalized]);

  function handleClose() {
    if (normalized) {
      dismissBannerMessage(normalized);
    }
    setOpen(false);
  }

  if (!normalized) {
    return null;
  }

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      aria-labelledby="config-banner-dialog-title"
      maxWidth="sm"
      fullWidth
    >
      <DialogTitle id="config-banner-dialog-title">Notice</DialogTitle>
      <DialogContent>
        <Alert severity="warning" role="status" icon={false}>
          {normalized}
        </Alert>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} variant="contained" autoFocus>
          OK
        </Button>
      </DialogActions>
    </Dialog>
  );
}

ConfigBannerDialog.propTypes = {
  message: PropTypes.string
};

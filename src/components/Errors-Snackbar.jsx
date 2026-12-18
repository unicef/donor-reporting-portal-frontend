import React, { useEffect, useState } from 'react';
import { pathOr } from 'ramda';
import { useSelector, useDispatch } from 'react-redux';
import Snackbar from '@mui/material/Snackbar';
import { makeStyles } from 'styles/makeStyles';
import { MySnackbarContentWrapper } from './Snackbars';
import { setError } from 'slices/error';
import { selectError } from 'selectors/ui-flags';

const SHAREPOINT_SEARCH_UNAVAILABLE_MESSAGE =
  "Document search is currently unavailable. We're aware of the issue and our team is working to fix it.";

const useStyles2 = makeStyles(theme => ({
  margin: {
    margin: theme.spacing(1)
  }
}));

function isSharepointSearchError(error) {
  const url = pathOr('', ['config', 'url'])(error);
  return typeof url === 'string' && url.includes('/sharepoint/search');
}

export default function ErrorsSnackbar() {
  const classes = useStyles2();
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();
  const error = useSelector(selectError);
  const [errorMessage, setErrorMessage] = useState('');
  const [variant, setVariant] = useState('error');

  function buildErrorMessage(error) {
    if (isSharepointSearchError(error)) {
      setVariant('warning');
      setErrorMessage(SHAREPOINT_SEARCH_UNAVAILABLE_MESSAGE);
      return;
    }

    let message = pathOr(`Error: ${error.message}`, ['response', 'data', 'detail'])(error);
    if (error.config) {
      message += `. Failure at url: ${error.config.url}`;
    }
    setVariant('error');
    setErrorMessage(message);
  }
  useEffect(() => {
    if (error) {
      buildErrorMessage(error);
      setOpen(true);
    } else {
      setOpen(false);
    }
  }, [error]);

  const handleClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }

    dispatch(setError(null));
  };

  return (
    <div>
      <Snackbar
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'center'
        }}
        open={open}
      >
        <MySnackbarContentWrapper
          variant={variant}
          onClose={handleClose}
          className={classes.margin}
          message={errorMessage}
        />
      </Snackbar>
    </div>
  );
}

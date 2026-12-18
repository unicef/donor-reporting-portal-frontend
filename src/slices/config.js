import {
  createSlice
} from '@reduxjs/toolkit';

export const configInitialState = {
  tracker: {},
  source_id: {},
  notice: ''
};

const configSlice = createSlice({
  name: 'config',
  initialState: configInitialState,
  reducers: {
    onReceiveConfig(state, action) {
      if (typeof action.payload === 'string') {
        return {
          ...configInitialState,
          notice: action.payload
        };
      }
      return {
        ...configInitialState,
        ...action.payload
      };
    }
  }
});

export const {
  reducer: config
} = configSlice;
export const {
  onReceiveConfig
} = configSlice.actions;

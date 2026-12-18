import { createSlice } from '@reduxjs/toolkit';

export const configInitialState = {
  tracker: {},
  source_id: {},
  notice: '',
  banner_message: ''
};

const configSlice = createSlice({
  name: 'config',
  initialState: configInitialState,
  reducers: {
    onReceiveConfig(state, action) {
      if (typeof action.payload === 'string') {
        return {
          ...configInitialState,
          notice: action.payload,
          banner_message: action.payload
        };
      }
      const payload = action.payload || {};
      const banner = payload.banner_message ?? payload.notice ?? '';
      return {
        ...configInitialState,
        ...payload,
        notice: banner,
        banner_message: banner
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

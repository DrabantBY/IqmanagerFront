import { createSlice } from "@reduxjs/toolkit";
import { HYDRATE } from "next-redux-wrapper";
import { ExtraType } from "../Posts/postByIdSlice";
import { AppThunk } from "../store";

type TimeRangeType = {
  start: number | null;
  end: number | null;
};

type UserChoiceType = {
  year: number;
  month: number;
  dateStart: number;
  previousDate: number;
  previousYear: number;
  previousMonth: number;
  timeRange: TimeRangeType;
};
export interface SelectedEvent {
  orderId?: number;
  id: number | null;
  dateEvent: number | null;
  duration: number | null;
  people: number | null;
  address: string[] | null;
  extras: ExtraType[];
  quantity: number;
  eventName: string | null;
  comment: string | null;
  priceDelivery: number;
  util: {
    address: {
      length: number | null;
    };
    userChoice: UserChoiceType;
  };
}

const initialState = {
  orderId: null,
  id: null,
  dateEvent: null,
  duration: null,
  people: null,
  address: [],
  quantity: null,
  comment: null,
  eventName: null,
  priceDelivery: 0,
  extras: [],
  extraIds: [],
  util: {
    address: {
      length: null,
    },
    userChoice: {
      year: new Date().getFullYear(),
      month: new Date().getMonth(),
      timeRange: {
        end: null,
        start: null,
      },
      dateStart: null,
      previousDate: null,
      previousMonth: null,
      previousYear: null,
    },
  },
} as SelectedEvent;

export const selectedEventSlice = createSlice({
  name: "selectedEvent",

  initialState,

  reducers: {
    reset: () => initialState,
    setEventId: (
      state,
      action: {
        payload: {
          data: number;
        };
      }
    ) => {
      state.id = action.payload.data;
    },
    setQuantity: (
      state,
      action: {
        payload: {
          data: number;
        };
      }
    ) => {
      state.quantity = action.payload.data;
    },
    setEventExtraById: (
      state,
      action: {
        payload: {
          data: ExtraType;
          extraId: number;
        };
      }
    ) => {
      const ids = state.extras.map((item) => item.id);
      const index = ids.indexOf(action.payload.extraId);
      if (index >= 0) {
        state.extras[index] = action.payload.data;
      } else {
        state.extras.push(action.payload.data);
      }
    },

    setAddress: (
      state,
      action: {
        payload: {
          data: string[];
        };
      }
    ) => {
      state.address = action.payload.data;
    },
  },

  extraReducers: {
    [HYDRATE]: (state, action) => {
      // console.log("HYDRATE", state, action.payload);
      // eslint-disable-next-line @typescript-eslint/no-unsafe-return
      return {
        ...state,
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        ...action.selectedEvent,
      };
    },
  },
});

// =======================================

export const setSelectedEventId =
  (id: number): AppThunk =>
  (dispatch) => {
    dispatch(
      selectedEventSlice.actions.setEventId({
        data: id,
      })
    );
  };
export const setSelectedEventExtraById =
  (extras: ExtraType, extraId: number): AppThunk =>
  (dispatch) => {
    dispatch(
      selectedEventSlice.actions.setEventExtraById({
        data: extras,
        extraId: extraId,
      })
    );
  };

export const setSelectedEventAddress =
  (addresses: string[]): AppThunk =>
  (dispatch) => {
    dispatch(
      selectedEventSlice.actions.setAddress({
        data: addresses,
      })
    );
  };

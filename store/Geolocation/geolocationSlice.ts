import { createSlice } from '@reduxjs/toolkit';
import { DEFAULT_USER_ADDRESS } from '../../consts/ymaps';

export interface LocationType {
  country: string;
  region: string;
  city: string;
}

export interface GeolocationState {
  coordinates: {
    latitude: number;
    longitude: number;
    timestamp: number;
    accuracy?: number;
  };
  userLocation: LocationType;
  routeDistance?: number | null;
}

export interface IGeolocationAction {
  payload: {
    latitude: number;
    longitude: number;
    timestamp: number;
    accuracy?: number;
  };
}

// Moscow: 55.75010771828139, 37.61964832710984
const initialState: GeolocationState = {
  coordinates: {
    latitude: 55.75010771828139,
    longitude: 37.61964832710984,
    timestamp: new Date().getTime(),
  },
  userLocation: DEFAULT_USER_ADDRESS,
  routeDistance: null,
};

interface ISetUserLocation {
  payload: {
    location: LocationType;
  };
}

export const geolocationSlice = createSlice({
  name: 'geolocationSlice',
  initialState,
  reducers: {
    askLocation: (state, action: IGeolocationAction) => {
      state.coordinates.latitude = action.payload.latitude;
      state.coordinates.longitude = action.payload.longitude;
      state.coordinates.timestamp = action.payload.timestamp;
      state.coordinates.accuracy = action.payload.accuracy;
    },
    setUserRegion: (state, action: ISetUserLocation) => {
      state.userLocation = action.payload.location;
    },
    setRouteDistance: (
      state,
      { payload: routeDistance }: { payload: number },
    ) => {
      state.routeDistance = routeDistance;
    },
  },
});

export const { askLocation, setUserRegion, setRouteDistance } =
  geolocationSlice.actions;

export default geolocationSlice.reducer;

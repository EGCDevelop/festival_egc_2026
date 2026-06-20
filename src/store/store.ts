import { configureStore } from "@reduxjs/toolkit";
import { authSlice } from "./authSlice";
import { invitationSlice } from "./invitationSlice";

export const store = configureStore({
    reducer: {
        auth: authSlice.reducer,
        invitation: invitationSlice.reducer
    },

    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
        }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
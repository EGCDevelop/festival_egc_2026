import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { IAuth } from "../interface/IAuth";

interface AuthState {
    isLoadingAuth: boolean;
    status: "checking" | "authenticated" | "not-authenticated";
    user?: IAuth;
    errorAuthMessage?: string;
}

const initialState: AuthState = {
    isLoadingAuth: false,
    status: "checking",
    user: {
        festivalId: 0,
        festivalName: '',
        festivalUbication: '',
        festivalDate: '',
        festivalStartTime: '',
        gestBandId: 0,
        gestBandName: '',
        gestBandState: 0,
        gestFestivalId: 0,
        gestFestivalActive: 0,
        gestFestivalNumberEntries: 0,
        gestFestivalParticipation: 0
    },
    errorAuthMessage: undefined
}

export const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        onLoadingAuth: (state) => {
            state.isLoadingAuth = true;
            state.user = undefined;
            state.status = "not-authenticated";
            state.errorAuthMessage = undefined;
        },

        onLogin: (state, action: PayloadAction<IAuth>) => {
            state.isLoadingAuth = false;
            state.status = "authenticated";
            state.user = action.payload;
            state.errorAuthMessage = undefined;
        },

        onLogout: (state) => {
            state.isLoadingAuth = false;
            state.status = "not-authenticated";
            state.user = undefined;
            state.errorAuthMessage = undefined;
        },

        onSetErrorAuthMessage: (state, action: PayloadAction<string>) => {
            state.isLoadingAuth = false;
            state.errorAuthMessage = action.payload;
            state.status = "not-authenticated";
        },
    }
});

export const { onLoadingAuth, onLogin, onLogout, onSetErrorAuthMessage } =
    authSlice.actions;

export default authSlice.reducer;
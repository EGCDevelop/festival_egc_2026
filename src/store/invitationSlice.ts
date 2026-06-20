import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface InvitationSlice {
    isLoadingInvitationSlice: boolean;
    errorMessageInvitationSlice?: string;
    invitationCreated: boolean;
}

const initialState: InvitationSlice = {
    isLoadingInvitationSlice: false,
    errorMessageInvitationSlice: undefined,
    invitationCreated: false
}

export const invitationSlice = createSlice({
    name: 'invitation',
    initialState,
    reducers: {
        onLoadingInvitationSlice: (state) => {
            state.isLoadingInvitationSlice = true;
            state.errorMessageInvitationSlice = undefined;
        },

        onCreateInvitation: (state, action: PayloadAction<boolean>) => {
            state.isLoadingInvitationSlice = false,
                state.errorMessageInvitationSlice = undefined,
                state.invitationCreated = action.payload
        },

        onErrorInvitationSlice: (state, action: PayloadAction<string | undefined>) => {
            state.isLoadingInvitationSlice = false;
            state.invitationCreated = false;
            state.errorMessageInvitationSlice = action.payload;
        }
    }
});

export const { onLoadingInvitationSlice, onCreateInvitation, onErrorInvitationSlice } = invitationSlice.actions;
export default invitationSlice.reducer;
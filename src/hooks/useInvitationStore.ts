import { useDispatch, useSelector } from "react-redux";
import Config from "../utils/Config";
import type { AppDispatch, RootState } from "../store/store";
import type { IInvitation } from "../interface/IInvitation";
import { onCreateInvitation, onErrorInvitationSlice, onLoadingInvitationSlice } from "../store/invitationSlice";

const apiUrl = Config.apiUrl;
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const useInvitationStore = () => {
    const { isLoadingInvitationSlice, invitationCreated, errorMessageInvitationSlice } = useSelector((state: RootState) => state.invitation);
    
    const dispatch = useDispatch<AppDispatch>();

    const AcceptInvitation = async (data: IInvitation) => {
        dispatch(onLoadingInvitationSlice());

        try {
            const response = await fetch(`${apiUrl}/Invitation/accept_invitation`, {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            }
            );

            const result = await response.json();

            await sleep(4000);

            if (!response.ok || !result.ok) {
                dispatch(onErrorInvitationSlice(result.message || "Error al aceptar tu invitación"))
                return;
            }

            dispatch(onCreateInvitation(result.ok === true));
        } catch (error) {
            dispatch(onErrorInvitationSlice((error as Error).message));
        }
    }

    const RejectInvitation = async (data: IInvitation) => {
        dispatch(onLoadingInvitationSlice());

        try {
            const response = await fetch(`${apiUrl}/Invitation/reject_invitation`, {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            }
            );

            const result = await response.json();

            await sleep(4000);

            if (!response.ok || !result.ok) {
                dispatch(onErrorInvitationSlice(result.message || "Error al aceptar tu invitación"))
                return;
            }

            dispatch(onCreateInvitation(result.ok === true));
        } catch (error) {
            dispatch(onErrorInvitationSlice((error as Error).message));
        }
    }

    return {
        AcceptInvitation,
        RejectInvitation,

        isLoadingInvitationSlice,
        invitationCreated,
        errorMessageInvitationSlice
    }
}

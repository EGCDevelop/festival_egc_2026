import { useDispatch, useSelector } from "react-redux";
import Config from "../utils/Config";
import type { AppDispatch, RootState } from "../store/store";
import { onLoadingAuth, onLogin, onLogout, onSetErrorAuthMessage } from "../store/authSlice";
import type { IAuth } from "../interface/IAuth";

const apiUrl = Config.apiUrl;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const useAuthStore = () => {
    const { status, isLoadingAuth, errorAuthMessage, user } = useSelector(
        (state: RootState) => state.auth
    );

    const dispatch = useDispatch<AppDispatch>();

    const startLogin = async (invitationCode: string) => {
        dispatch(onLoadingAuth());

        try {
            const payload = {
                invitationCode,
            };

            const response = await fetch(`${apiUrl}/Invitation/invitation_validate`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload), // Se envía como JsonObject
            });

            const data = await response.json();

            await sleep(4000);

            // Validamos respuesta del servidor
            if (!response.ok || !data.ok) {
                dispatch(
                    onSetErrorAuthMessage(
                        data?.message || "Código incorrecto"
                    )
                );
                localStorage.clear();
                return;
            }

            const userData: IAuth = {
                festivalId: data.festivalId,
                festivalName: data.festivalName,
                festivalUbication: data.festivalUbication,
                festivalDate: data.festivalDate,
                festivalStartTime: data.festivalStartTime,
                gestBandId: data.gestBandId,
                gestBandName: data.gestBandName,
                gestBandState: data.gestBandState,
                gestFestivalId: data.gestFestivalId,
                gestFestivalActive: data.gestFestivalActive,
                gestFestivalNumberEntries: data.gestFestivalNumberEntries,
                gestFestivalParticipation: data.gestFestivalParticipation
            }

            sessionStorage.setItem("egc-festival", JSON.stringify(userData));

            dispatch(onLogin(userData));

        } catch (error) {
            await sleep(4000);
            sessionStorage.clear();
            dispatch(
                onSetErrorAuthMessage(
                    "No se pudo conectar al servidor. Intenta más tarde."
                )
            );
        }
    };

    const startLogout = () => {
        sessionStorage.clear();
        dispatch(onLogout());
    };

    const checkout = () => {
        dispatch(onLoadingAuth());

        const session = sessionStorage.getItem("egc-festival");

        if (!session) {
            dispatch(onLogout());
            return;
        }

        const data = JSON.parse(session);

        if (Number(data.gestFestivalActive) === 0) {
            sessionStorage.removeItem("egc-festival");
            dispatch(onLogout());
            return;
        }

        const userData: IAuth = {
            festivalId: data.festivalId,
            festivalName: data.festivalName,
            festivalUbication: data.festivalUbication,
            festivalDate: data.festivalDate,
            festivalStartTime: data.festivalStartTime,
            gestBandId: data.gestBandId,
            gestBandName: data.gestBandName,
            gestBandState: data.gestBandState,
            gestFestivalId: data.gestFestivalId,
            gestFestivalActive: data.gestFestivalActive,
            gestFestivalNumberEntries: data.gestFestivalNumberEntries,
            gestFestivalParticipation: data.gestFestivalParticipation
        }

        dispatch(onLogin(userData));
    }

    return {
        status,
        isLoadingAuth,
        errorAuthMessage,
        user,

        startLogin,
        startLogout,
        checkout
    }

}
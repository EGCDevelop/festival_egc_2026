import { Navigate, Route, Routes } from "react-router-dom"
import { Login } from "../pages/login/Login"
import { useAuthStore } from "../hooks/useAuthStore"
import { useEffect } from "react";
import { CuatomLoading } from "../components/CuatomLoading";
import { InvitationPage } from "../pages/invitation/InvitationPage";

export const AppRouter = () => {
    const { status, checkout } = useAuthStore();

    useEffect(() => {
        checkout();
    }, []);

    if (status === 'checking') return <CuatomLoading />

    return (
        <Routes>
            {
                status === "not-authenticated" ?

                    <>
                        <Route path="/auth/*" element={<Login />} />
                        <Route path="/*" element={<Navigate to="/auth/login" />} />
                    </>
                    :
                    <>
                        <Route path="/">
                            <Route index element={<Navigate to="/invitation" />} />
                            <Route path="invitation" element={<InvitationPage />} />
                            <Route path="/*" element={<Navigate to="/invitation" />} />
                            <Route path="*" element={<Navigate to="/invitation" />} />
                        </Route>
                    </>
            }
        </Routes>
    )
}

import { Navigate } from "react-router-dom";
import { useAuth, useAuthLoading } from "../../authentication/useAuth";
import type { ReactNode } from "react";
export default function ProtectedRoute({ children }:{children:ReactNode}) {
    const user = useAuth();
    const {loading} = useAuthLoading()??{loading:true};
    if (loading) {
        return <h3>Loading...</h3>;
    }
    if (!user) {
        return <Navigate to="/login" replace />
    }
    return children;
}
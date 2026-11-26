import { Navigate } from "react-router";
import { useAuth } from "../context/AuthContext";

export function ProtectedRouter({children}) {
    const {user,loading} = useAuth();

    if(loading) return <p>Loading...</p> ;
    if(!user) return <Navigate to='/auth' replace /> ;

    return children
}
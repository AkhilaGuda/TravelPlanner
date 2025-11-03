import { onAuthStateChanged  , type User} from "firebase/auth";
import { auth } from "./firebase";
import React,{  useEffect, useState, useContext, createContext, type ReactNode } from "react";


interface AuthContextType{
    user : User | null;
    setUser: React.Dispatch<React.SetStateAction<User | null>>;
    email: string | null;
    setEmail: React.Dispatch<React.SetStateAction<string | null>>;
    displayName: string|null;
    setDisplayName: React.Dispatch<React.SetStateAction<string | null>>

}
interface AuthLoadingContextType{
    loading:boolean;
    setLoading:(value:boolean)=>void;
}
const AuthContext = createContext<AuthContextType | null>(null);
const AuthLoadingContext = createContext<AuthLoadingContextType| null>(null);
export function AuthProvider({ children }:{children:ReactNode}) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const[email,setEmail]=useState<string | null>(null);
    const[displayName,setDisplayName]=useState<string | null>(null);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setEmail(currentUser?.email ?? null);
            setDisplayName(currentUser?.displayName ?? null);
            setLoading(false);
        });
        return unsubscribe;
    }, []);
    return (
        <AuthContext.Provider value={{user,setUser,email,setEmail,displayName,setDisplayName}}>
            <AuthLoadingContext.Provider value={{loading,setLoading}}>
                {children}
            </AuthLoadingContext.Provider>
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
export function useAuthLoading() {
    return useContext(AuthLoadingContext);
}
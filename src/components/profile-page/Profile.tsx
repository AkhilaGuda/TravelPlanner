import { useAuth } from "../../authentication/useAuth";
import { Outlet } from "react-router-dom";
import ProfileButtons from "./ProfileButtons";
import { useLocation } from "react-router-dom";
import './Profile.css';
export default function Profile() {
    const user = useAuth();
    const location = useLocation();
    const isBaseProfile = location.pathname === "/profile";
    return (
        <div>
            <div className="profile" >Welcome, <strong>{user?.displayName || "Guest"}</strong></div>
            {isBaseProfile && <ProfileButtons />}
            <Outlet />
        </div>
    )
}
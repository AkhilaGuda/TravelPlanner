import { useContext, useEffect } from "react";
import { Link } from "react-router-dom";
import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    IconButton,
    Tooltip,
    CircularProgress,
} from "@mui/material";
import {
    LightMode as LightModeIcon,
    DarkMode as DarkModeIcon,
    AccountCircle as AccountCircleIcon,
    Logout as LogoutIcon,
    HolidayVillageSharp as HolidayVillageSharpIcon
} from '@mui/icons-material';

import { useAuth, useAuthLoading } from "../../authentication/useAuth";
import { auth } from '../../authentication/firebase';
import { useTheme } from "./ThemeContext";
import './NavBar.css';

const NavBar = () => {
    const {user} = useAuth()?? {user:null};
    const {loading} = useAuthLoading() ?? {loading :true};
    const { theme, toggleTheme } = useTheme();

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    const handleLogout = () => {
        auth.signOut();
    };

    if (loading) {
        return (
            <AppBar position="sticky" className="navbar-appbar">
                <Toolbar className="navbar-toolbar">
                    <Typography variant="h6">Loading...</Typography>
                    <CircularProgress size={24} color="inherit" />
                </Toolbar>
            </AppBar>
        );
    }

    return (
        <AppBar position="sticky" className="navbar-appbar">
            <Toolbar className="navbar-toolbar">
                <div className="navbar-left">
                    <IconButton component={Link} to="/" className="navbar-icon">
                        <HolidayVillageSharpIcon />
                    </IconButton>
                    <Button component={Link} to="/cities" className="navbar-link">Cities</Button>
                    <Button component={Link} to="/itineraries" className="navbar-link">Itineraries</Button>

                    {user && (
                        <Button component={Link} to="/createItinerary" className="navbar-link">Create Itinerary</Button>
                    )}
                </div>

                <div className="navbar-right">
                    {user && (
                        <Tooltip title="Profile">
                            <IconButton component={Link} to="/profile" className="navbar-icon">
                                <AccountCircleIcon />
                            </IconButton>
                        </Tooltip>
                    )}

                    {user ? (
                        <Tooltip title="Logout">
                            <IconButton onClick={handleLogout} className="navbar-icon">
                                <LogoutIcon />
                            </IconButton>
                        </Tooltip>
                    ) : (
                        <Button component={Link} to="/login" className="navbar-link">Login / Signup</Button>
                    )}

                    <IconButton onClick={toggleTheme} className="navbar-icon">
                        {theme === 'light' ? (
                            <DarkModeIcon className="dark-icon" />
                        ) : (
                            <LightModeIcon className="light-icon" />
                        )}
                    </IconButton>
                </div>
            </Toolbar>
        </AppBar>
    );
};

export default NavBar;

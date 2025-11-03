import { signInWithEmailAndPassword } from "firebase/auth";
import React, { useState } from "react";
import { auth } from "../authentication/firebase";
import { Link, useNavigate } from 'react-router-dom';
import { TextField, Button, Paper, Stack, CircularProgress } from "@mui/material";
import { toast } from "react-toastify";
import { useAuthLoading } from "../authentication/useAuth";
import './Login.css';

export default function Login() {
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const loading = useAuthLoading();
    const navigate = useNavigate();
    const [loginLoading, setLoginLoading] = useState<boolean>(false);

    const handleLogin = async (e:React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setLoginLoading(true);
        try {
            await signInWithEmailAndPassword(auth, email, password);
            toast.success("Logged in successfully");
            navigate("/", { replace: true });
        } catch (error) {
            toast.error("Login failed. Please check credentials.");
        } finally {
            setLoginLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <Paper elevation={3} className="auth-paper">
                <form onSubmit={handleLogin}>
                    <h2>Login</h2>
                    <Stack spacing={2}>
                        <TextField label="Email" fullWidth required type="email" onChange={(e) => setEmail(e.target.value)} />
                        <TextField label="Password" type="password" fullWidth required onChange={(e) => setPassword(e.target.value)} />
                        <Button type="submit" disabled={loginLoading} className="auth-button">
                            {loginLoading ? <CircularProgress size={24} /> : "Login"}
                            
                        </Button>
                    </Stack>
                    <p>Don't have an account? <Link to="/signup">Signup</Link></p>
                </form>
            </Paper>
        </div>
    );
}

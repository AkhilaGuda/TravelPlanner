import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import React, { useState } from "react";
import { auth } from "../authentication/firebase";
import { Link, useNavigate } from 'react-router-dom';
import { TextField, Button, Paper, Stack, CircularProgress } from "@mui/material";
import { toast } from "react-toastify";
import './Signup.css';

export default function Signup() {
    const [name, setName] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [confirmPassword, setConfirmPassword] = useState<string>("");
    const [signupLoading, setSignupLoading] = useState<boolean>(false);
    const navigate = useNavigate();

    const isStrongPassword = (password:string) => {
        return (
            password.length >= 8 &&
            /[A-Z]/.test(password) &&
            /[a-z]/.test(password) &&
            /[0-9]/.test(password) &&
            /[^A-Za-z0-9]/.test(password)
        );
    };

    const handleSignup = async (e:React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!isStrongPassword(password)) {
            toast.error("Password must be at least 8 characters and include uppercase, lowercase, number, and special character.");
            return;
        }

        if (password !== confirmPassword) {
            toast.error("Password and confirm password must match.");
            return;
        }

        setSignupLoading(true);

        try {
            await createUserWithEmailAndPassword(auth, email, password);
            if(auth.currentUser){
            await updateProfile(auth.currentUser, {
                displayName: name
            });
            await auth.currentUser?.reload();
        }else{
            console.error("No user is currently signedin")
        }

            toast.success(`User ${name} registered successfully`);
            navigate("/", { replace: true });

        } catch (error) {
            toast.error("Email already in use");
        } finally {
            setSignupLoading(false);
        }
    };

    return (
        <div className="signup-container">
            <Paper elevation={3} className="signup-paper">
                <form onSubmit={handleSignup}>
                    <h2>Signup</h2>
                    <Stack spacing={2}>
                        <TextField label="Name" type="text" fullWidth required onChange={(e) => setName(e.target.value)} />
                        <TextField label="Email" type="email" fullWidth required onChange={(e) => setEmail(e.target.value)} />
                        <TextField label="Password" type="password" fullWidth required onChange={(e) => setPassword(e.target.value)} />
                        <TextField label="Confirm Password" type="password" fullWidth required onChange={(e) => setConfirmPassword(e.target.value)} />

                        <Button type="submit" className="signup-button" disabled={signupLoading}>
                            {signupLoading ? <CircularProgress size={24} /> : "Signup"}
                        </Button>
                    </Stack>
                    <p>Already have an account? <Link to="/login">Login</Link></p>
                </form>
            </Paper>
        </div>
    );
}

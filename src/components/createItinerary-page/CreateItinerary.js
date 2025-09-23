import React, { useState, useEffect } from "react";
import {TextField, Button, InputLabel, MenuItem, Select, FormControl} from "@mui/material";
import axios from 'axios';
import { useNavigate } from "react-router-dom";
import { useAuth, useAuthLoading } from '../../authentication/useAuth'
import { toast } from "react-toastify";
import { differenceInDays } from 'date-fns';
import { useMutation, useQueryClient } from "@tanstack/react-query";
import './CreateItinerary.css';

export function CreateItinerary() {
    const [destination, setDestination] = useState("");
    const [days, setDays] = useState("");
    const [dates, setDates] = useState(["", ""]);
    const [description, setDescription] = useState("");
    const [budget, setBudget] = useState("");
    const [groupSize, setGroupSize] = useState("");
    const navigate = useNavigate();
    const loading = useAuthLoading();
    const user = useAuth();
    const queryClient = useQueryClient();
    const postItinerary = async (newItinerary) => {
        const response = await axios.post('http://localhost:5000/itineraries', newItinerary);
        return response.data;
    }
    useEffect(() => {
        if (!loading && !user) {
            navigate('/login');
        }
    }, [user, loading, navigate]);
    const mutation = useMutation({
        mutationFn: postItinerary,
        onSuccess: () => {
            toast.success("Created successfully");
            queryClient.invalidateQueries({ queryKey: ['city-itineraries'] });
            navigate("/profile/createdTrips");
        },
        onError: (error) => {
            toast.error("Failed to create itinerary");
        }
    });
    if (loading) {
        return <p>loading....</p>;
    }

    const validateDates = (start, end, days) => {
        const diffDays = differenceInDays(end, start) + 1;
        if (diffDays !== days) return false;
        return true;
    }

    const handleCreateItinerary = (e) => {
        e.preventDefault();
        const daysNumber = parseInt(days, 10);
        if (daysNumber < 0 || daysNumber === 0) {
            toast.error("Days can't be NEGATIVE/ZERO");
            return;
        }

        if (!validateDates(dates[0], dates[1], daysNumber)) {
            toast.error("Please ensure the number of days matches the duration between start and end dates.");
            return;
        }
        const cost = parseInt(budget, 10);
        
        const size = parseInt(groupSize, 10);
        if (cost < 0) {
            
            toast.error("Budget can't be NEGATIVE");
            return;
        }
        if (size < 0) {
            toast.error("Group size can't be NEGATIVE");
            return;
        }
        const newItinerary = {
            userEmail: user?.email,
            destination: destination.toLowerCase(),
            days,
            dates,
            description,
            budget,
            groupSize
        };
        mutation.mutate(newItinerary);

    }
    return (
        <div>
            <div className="create-heading" style={{ fontSize: "40px", fontWeight: "bold" }}>Create new Itinerary</div>
            <div className="create-container">
                <div className="create-paper">
                    <form onSubmit={handleCreateItinerary}>
                        <div className="form-stack">
                            <FormControl >
                                <InputLabel id="destination-select">Destination</InputLabel>
                                <Select label="Destination" labelId="destination-select" value={destination} onChange={(e) => { setDestination(e.target.value) }}>
                                    <MenuItem value="hyderabad">Hyderabad</MenuItem>
                                    <MenuItem value="mumbai">Mumbai</MenuItem>
                                    <MenuItem value="delhi">Delhi</MenuItem>
                                    <MenuItem value="bangalore">Bangalore</MenuItem>
                                    <MenuItem value="Jaipur">Jaipur</MenuItem>
                                    <MenuItem value="Sikkim">Sikkim</MenuItem>
                                </Select>
                            </FormControl>

                            <TextField label="Number of Days" type="number" required value={days} onChange={(e) => { setDays(e.target.value) }} />
                            <div className="date-field">
                                <p style={{ textAlign: "left" }}>Start date</p>
                                <TextField type="date"
                                    value={dates[0]}
                                    required
                                    onChange={(e) => { setDates([e.target.value, dates[1]]) }} />
                            </div>

                            <div className="date-field">
                                <p style={{ textAlign: "left" }}>End date</p>

                                <TextField type="date"
                                    value={dates[1]}
                                    required
                                    onChange={(e) => { setDates([dates[0], e.target.value]) }} />
                            </div>

                            <TextField multiline rows={4} required label="Enter Description (activites, stay, Tips)" type="text" value={description} onChange={(e) => { setDescription(e.target.value) }} />
                            <TextField label="Budget per person(INR)" required type="number" value={budget} onChange={(e) => setBudget(e.target.value)} />
                            <TextField label="Group size" type="number" required value={groupSize} onChange={(e) => setGroupSize(e.target.value)} />
                            <Button type="submit" className="submit-button">Create</Button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../../authentication/useAuth";
import { Typography, Card, Box, Button } from "@mui/material";
import { toast } from "react-toastify";
import DeleteIcon from '@mui/icons-material/Delete';
import './UserCreatedTrips.css';
export interface CreatedItinerary{
    id:string,
    userEmail: string,
    destination: string,
    days : number,
    dates : string [] ,
    description : string,
    budget: number,
    groupSize : number
}
export default function UserCreatedTrips() {
    const [createdTrips, setCreatedTrips] = useState<CreatedItinerary []>([]);
    const user = useAuth();
    const handleDelete = async (trip:CreatedItinerary) => {
        try {
            await axios.delete(`http://localhost:5000/itineraries/${trip.id}`);
            toast.success(" Successfully deleted itinerary.");
            fetchCreatedTrips();
        }
        catch (error) {
            toast.error("Try again");
        }

    }
    const fetchCreatedTrips = async () => {
        try {
            const response = await axios.get<CreatedItinerary[]>('http://localhost:5000/itineraries');
            const userCreated = response.data.filter(
                itinerary => itinerary.userEmail === user?.email
            );
            setCreatedTrips(userCreated);
        } catch (error) {
            toast.error("Error fetching created trips.");
        }
    };
    useEffect(() => {
        fetchCreatedTrips();
    }, [user]);

    if (!user) return <p>Please log in to view your created trips.</p>;

    return (
        <Box className="created-trips-wrapper">
            {createdTrips.length > 0 && (
                <h2 className="created-trips-heading">Created Itineraries</h2>
            )}

            <Box className="created-trips-container">
                {createdTrips.length === 0 ? (
                    <Typography variant="h6" className="empty-message">
                        No trips created yet.
                    </Typography>
                ) : (
                    createdTrips.map((trip, idx) => (
                        <Card key={idx} className="created-trip-card">
                            <Typography><strong>Destination:</strong> {trip.destination}</Typography>
                            <Typography><strong>Dates:</strong> {trip.dates[0]} to {trip.dates[1]}</Typography>
                            <Typography><strong>Description:</strong> {trip.description}</Typography>
                            <Typography><strong>Budget:</strong> ₹{trip.budget}</Typography>
                            <Typography><strong>Group Size:</strong> {trip.groupSize}</Typography>
                            <Button onClick={() => handleDelete(trip)} className="delete-button">
                                <DeleteIcon className="delete-icon" />
                            </Button>
                        </Card>
                    ))
                )}
            </Box>
        </Box>
    );
}

import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Button, CircularProgress } from "@mui/material";
import DisplayItineraries from "../display-itineraries/DisplayItineraries";
import { useAuth } from "../../authentication/useAuth";
import { toast } from "react-toastify";
import type { Item } from "../display-itineraries/DisplayItineraries";
export default function CityItineraries() {
    const { city } = useParams<{city? : string}>();
    const [itineraries, setItineraries] = useState<Item[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const user = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        fetchCityItineraries();
    }, [city]);

    const fetchCityItineraries = async () => {
        try {
            const response = await axios.get<Item []>(`http://localhost:5000/itineraries?destination=${city}`);
            setItineraries(response.data);
        } catch (error) {
            if (error instanceof Error){
            console.error(error.message);
            toast.error("Unable to fetch itineraries, try again");
            }
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = () => {
        if (!user) {
            toast.info("Please login to create an itinerary.");
        } else {
            navigate("/createItinerary");
        }
    };

    if (loading) {
        return (
            <div style={{ display: "flex", justifyContent: "center", marginTop: "2rem" }}>
                <CircularProgress />
            </div>
        );
    }

    return (
        <div>
            <div style={{ display: "flex", justifyContent: "center", padding: "20px" }}>
                <div style={{ fontSize: "30px", fontWeight: "bold", paddingRight: "15px" }}>
                    {city? city.toUpperCase(): "No city is selected"}
                </div>
                <div>
                    <Button
                        variant="outlined"
                        color="primary"
                        onClick={handleCreate}
                    >
                        Create Itinerary
                    </Button>
                </div>
            </div>

            {itineraries.length === 0 ? (
                <p style={{ textAlign: "center", marginTop: "2rem" }}>No itineraries found for {city}.</p>
            ) : (
                <DisplayItineraries itineraries={itineraries} />
            )}
        </div>
    );
}

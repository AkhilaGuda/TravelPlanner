import { useAuth, useAuthLoading } from "../../authentication/useAuth";
import { useEffect, useState } from "react";
import axios from "axios";
import { Box, Card, Typography, Button, Tooltip } from "@mui/material";
import { toast } from "react-toastify";
import RemoveCircleIcon from '@mui/icons-material/RemoveCircle';
import './UserJoinedTrips.css';
import type { NewEntry } from "../display-itineraries/DisplayItineraries";
import type { CreatedItinerary } from "./UserCreatedTrips";

export default function UserJoinedTrips() {
  const [joinedTrips, setJoinedTrips] = useState<NewEntry []>([]);
  const user = useAuth();
  const authLoading=useAuthLoading();
  if(!authLoading){
    throw new Error("useAuthLoading must be used within AuthLoading Provider")
  }
   const {loading,setLoading}=authLoading;
  // const [loading, setLoading] = useState(true);
 

  const fetchJoinedTrips = async () => {
    if (!user?.email) return;
    try {
      // setLoading(true);
      const response = await axios.get<NewEntry []>(`http://localhost:5000/user?userEmail=${user.email}`);
      const filtered = response.data.filter(entry => entry.userEmail === user.email && entry);
      setJoinedTrips(filtered);
    } catch (error) {
      console.error("Failed to fetch joined trips:", error);
      setJoinedTrips([]);
    }
    // } finally {
    //    setLoading(false);
    // }
  };

  const handleExit = async (trip:CreatedItinerary) => {
    try {
      await axios.delete(`http://localhost:5000/user/${trip.id}`);
      toast.success("Exited from itinerary.");
      fetchJoinedTrips(); // Refetch after exit
    } catch (error) {
      toast.error("Try again");
    }
  };

  // Clear on logout
  // useEffect(() => {
  //   if (!authLoading && !user) {
  //     setJoinedTrips([]);
  //   }
  // }, [user, authLoading]);

  // // Fetch on login , guard to fetch only when user exists and is not stale
  // useEffect(() => {
  //   if (!authLoading && user?.email) {
  //     fetchJoinedTrips();
  //   }
  // }, [user?.email, authLoading]);
  useEffect(() => {
    if(!loading && user?.email){
    fetchJoinedTrips();
    }

  }, [user?.email,loading]);
  if (loading) return <p>Loading user data...</p>;
  if (!user) return <p>Please log in to view joined trips.</p>;

  return (
    <Box className="joined-trips-wrapper">
      {joinedTrips.length > 0 && <h2 className="section-heading">Joined Itineraries</h2>}

      <div className="joined-trips-container">
        {joinedTrips.length === 0 ? (
          <p className="empty-message">You haven't joined any itineraries yet.</p>
        ) : (
          joinedTrips.map((trip) => (
            <Card key={trip.item.id} className="joined-trip-card">
              <Typography><strong>Destination:</strong> {trip.item.destination}</Typography>
              <Typography><strong>Days:</strong> {trip.item.days}</Typography>
              <Typography><strong>Dates:</strong> {trip.item.dates[0]} to {trip.item.dates[1]}</Typography>
              <Typography><strong>Description:</strong> {trip.item.description}</Typography>
              <Typography><strong>Budget per person: ₹</strong> {trip.item.budget}</Typography>
              <Typography><strong>Group Size:</strong> {trip.item.groupSize}</Typography>
              <Tooltip title="Exit">
                <Button onClick={() => handleExit(trip.item)} className="exit-button">
                  <RemoveCircleIcon className="exit-icon" />
                </Button>
              </Tooltip>
            </Card>
          ))
        )}
      </div>
    </Box>
  );

}

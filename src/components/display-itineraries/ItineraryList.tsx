import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import DisplayItineraries from "./DisplayItineraries";
// import { Itinerary } from "../createItinerary-page/CreateItinerary";
export default function ItineraryList() {
    const { data: itineraries = [], isLoading, isError, error } = useQuery({
        queryKey: ["itineraries"],
        queryFn: async () => {
            const response = await axios.get("http://localhost:5000/itineraries");
            return response.data;
        },
        staleTime: 1000 * 60 * 5,
    });
    if (isLoading) return <p>Loading itineraries...</p>;
    if (isError) return <p>Error: {error.message}</p>;
    return <DisplayItineraries itineraries={itineraries} />;
}

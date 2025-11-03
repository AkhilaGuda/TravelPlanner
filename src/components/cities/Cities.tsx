import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import './Cities.css';
export interface city{
    cityName:string;
    image:string;
}
export default function Cities() {
    const navigate = useNavigate();
    const {
        data: cities = [],
        isLoading, isError, error } = useQuery< city[],Error>({
            queryKey: ["cities"],
            queryFn: async () => {
                const response = await axios.get("http://localhost:5000/cities");
                return response.data;
            },
            staleTime: 1000 * 60 * 5
        });

    const handleCityClick = (cityName:string) => {
        navigate(`/itineraries/${cityName.toLowerCase()}`);
    };

    if (isLoading) return <h3>Loading cities...</h3>;
    if (isError) return <h3>Error: {error.message}</h3>;

    return (
        <div>
            <h1>CITIES</h1>
            <div className="cities">
                {cities.map((city, idx) => (
                    <div
                        className="city-card"
                        key={idx}
                        onClick={() => handleCityClick(city.cityName)}>
                        <h2>{city.cityName}</h2>
                        <img className="city-image"
                            src={city.image}
                            alt={`${city.cityName} image`}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}

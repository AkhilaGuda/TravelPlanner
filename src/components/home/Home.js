import { Button, Paper, Box, Stack } from "@mui/material";
import { Link } from "react-router-dom";
import './Home.css'; // Optional if moving styles to a CSS file

export default function Home() {
    return (
        <Box className="home-container">
            <Paper elevation={3} className="home-content">
                <Stack spacing={2}>
                    <Button variant="outlined" color="info" component={Link} to="/itineraries">
                        List Available Itineraries
                    </Button>
                    <Button variant="outlined" color="info" component={Link} to="/createItinerary">
                        Create Your Own Trip
                    </Button>
                </Stack>
            </Paper>

            <Box
                component="img"
                src="/travel-concept2.png"
                alt="Travel concept background"
                className="home-background"
            />
        </Box>
    );
}

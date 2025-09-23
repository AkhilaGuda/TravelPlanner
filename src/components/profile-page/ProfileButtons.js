import { Button, Paper, Box, Stack } from "@mui/material";
import { Link } from "react-router-dom";
import './ProfileButtons.css';

export default function ProfileButtons() {
    return (
        <Box className="profile-buttons-wrapper">
            <Paper className="profile-buttons-paper" elevation={3}>
                <Stack spacing={2} className="profile-buttons-stack">
                    <Button
                        className="profile-button"
                        variant="outlined"
                        color="primary"
                        component={Link}
                        to="/profile/joinedTrips"
                    >
                        List Joined Itineraries
                    </Button>
                    <Button
                        className="profile-button"
                        variant="outlined"
                        color="primary"
                        component={Link}
                        to="/profile/createdTrips"
                    >
                        List Created Itineraries
                    </Button>
                </Stack>
            </Paper>
        </Box>
    );
}

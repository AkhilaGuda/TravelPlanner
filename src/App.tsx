import './App.css';
import Login from './components/Login';
import Signup from './components/Signup'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Cities from './components/cities/Cities';
import { CreateItinerary } from './components/createItinerary-page/CreateItinerary';
import ItineraryList from './components/display-itineraries/ItineraryList';
import NavBar from './components/navigations/NavBar';
import CityItineraries from './components/cities/CityItineraries';
import Home from './components/home/Home';
import Profile from './components/profile-page/Profile';
import ProtectedRoute from './components/navigations/ProtectedRoute';
import UserJoinedTrips from './components/profile-page/UserJoinedTrips';
import UserCreatedTrips from './components/profile-page/UserCreatedTrips';
import { ToastContainer } from 'react-toastify';
import NotFound from './components/navigations/NotFound';
import 'react-toastify/dist/ReactToastify.css';
import { ThemeProvider } from './components/navigations/ThemeContext';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';


function App() {

  const queryClient = new QueryClient();
  return (
    <ThemeProvider>
      <div className='app'>
        <QueryClientProvider client={queryClient}>
          <Router>
            <NavBar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/cities" element={<Cities />} />
              {/* ProtectedRoutes */}
              <Route path="/createItinerary" element={<ProtectedRoute><CreateItinerary /></ProtectedRoute>} />
              <Route path="/itineraries" element={<ItineraryList />} />
              <Route path="/itineraries/:city" element={<CityItineraries />} />
              <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} >
                {/* Lets also add protection for chids for syntactic explanation */}
                <Route path="joinedTrips" element={<ProtectedRoute><UserJoinedTrips /></ProtectedRoute>} />
                <Route path="createdTrips" element={<ProtectedRoute><UserCreatedTrips /></ProtectedRoute>} />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Router>
        </QueryClientProvider>
        <ToastContainer position='top-right' autoClose={3000} hideProgressBar={false} closeOnClick />
      </div>
    </ThemeProvider>

  );
}

export default App;

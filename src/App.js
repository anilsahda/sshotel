import { useDispatch } from "react-redux";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoutes";
import Home from './screens/Home/Home'
import About from './screens/About/About'
import Contact from './screens/Contact/Contact'
import Rooms from './screens/Rooms/Rooms'
import Navbar from './components/Navbar/Navbar'
import Login from './components/Login/Login'
import Signup from './components/Signup/Signup'
import SingleRoom from "./screens/Rooms/SingleRoom";
import Booknow from './components/Booking/Booknow'
import MyBookings from './components/Booking/MyBookings'
import MyFooter from "./components/Footer/MyFooter";
import MyCopyright from "./components/Copyright/MyCopyright";

function App() {
  const dispatch = useDispatch();
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" index element={<Home />} />
          <Route path="/rooms" element={<Rooms />} />
          <Route path="/about" element={<About />} />
          {/* <Route path="/bookings" element={<ProtectedRoute> <Bookings /> </ProtectedRoute>} /> */}
          <Route path="/booknow/:roomType" element={<ProtectedRoute><Booknow /></ProtectedRoute>} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/singleRoom/:roomType" element={<SingleRoom />} />
          <Route path="/mybookings" element={<MyBookings />} />
        </Routes>
        <MyFooter/>
        <MyCopyright/>
      </BrowserRouter>
    </div>
  );
}

export default App;

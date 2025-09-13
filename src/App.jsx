import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import BookingDetails from "./Components/BookingDetails.jsx";
import PaymentDetails from "./Components/PaymentDetails.jsx";
import OrderSuccess from "./Components/OrderSuccess.jsx";
import Navbar from "./components/Navbar.jsx";
import Upcoming from "./pages/Upcoming.jsx";
import Notifications from "./pages/Notifications.jsx";
import Profile from "./pages/Profile.jsx";
import Help from "./pages/HelpSupport.jsx";
import Report from "./pages/ReportIssue.jsx";
import TrackOrder from "./components/TrackOrder.jsx";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<BookingDetails />} />
        <Route path="/payment" element={<PaymentDetails />} />
        <Route path="/ordersuccess" element={<OrderSuccess />} />
       <Route path="/vmb" element={<Navbar />}>
  {/* Default child route for /vmb */}
  <Route index element={<Upcoming />} />

  {/* Other child routes */}
  <Route path="upcoming" element={<Upcoming />} />
  <Route path="notifications" element={<Notifications />} />
  <Route path="profile" element={<Profile />} />
</Route>

        <Route path = "/help" element = {<Help />}/>
        <Route path = "/report" element = {<Report/>}/>
        <Route path = "/trackorder" element = {<TrackOrder/>}/>



      </Routes>
    </Router>
  );
}

export default App;

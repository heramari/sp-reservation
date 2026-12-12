import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Overview from "./pages/my-overview/Overview";
import LabCalendar from "./pages/my-labcalendar/LabCalendar";
import Equipment from "./pages/my-resources/Equipment";
import Rooms from "./pages/my-resources/Rooms";
import MyProfile from "./pages/my-profile/MyProfile";
import Users from "./pages/my-users/Users";
import Approvals from "./pages/my-approvals/Approvals";
// import ContactUs from "./pages/ContactUs";

function App() {
  const currentRole = "admin";
  return (
    <BrowserRouter>
      <div className="app">
        <Header />

        <div className="app__body">
          <Sidebar role="admin" onSignOut={() => console.log("sign out")} />

          <main className="app__main">
            <div className="app__content">
              <Routes>
                  <Route path="/" element={<Navigate to="/overview" replace />} />
                  <Route path="/overview" element={<Overview />} />
                  {/* <Route path="/overview" element={<h2>Overview</h2>} /> */}
                  <Route path="/calendar" element={<LabCalendar />} />
                  {/* <Route path="/calendar" element={<h2>Lab Calendar</h2>} /> */}
                  <Route path="/equipment" element={<Equipment role={currentRole} />} />
                  {/* <Route path="/equipment" element={<h2>Equipment</h2>} /> */}
                  <Route path="/rooms" element={<Rooms role={currentRole} />} />
                  {/* <Route path="/rooms" element={<h2>Rooms</h2>} /> */}
                  <Route path="/profile" element={<MyProfile />} />
                  {/* <Route path="/profile" element={<h2>My Profile</h2>} /> */}
                  <Route path="/users" element={<Users />} />
                  {/* <Route path="/users" element={<h2>Users</h2>} /> */}
                  <Route path="/approvals" element={<Approvals />} />
                  {/* <Route path="/approvals" element={<h2>Approvals</h2>} /> */}
                  {/* <Route path="/contact" element={<ContactUs />} /> */}
                  {/* <Route path="/contact" element={<h2>Contact Us</h2>} /> */}
                  
                </Routes>
            </div>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
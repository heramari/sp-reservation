import { BrowserRouter, Routes, Route, Navigate, Outlet, useNavigate } from "react-router-dom";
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
import Login from "./pages/login/Login";
// import ContactUs from "./pages/ContactUs";

const currentRole = "admin";

// The frame around every page except Login: top bar, sidebar and the page itself.
// <Outlet /> is where the page for the current address is drawn.
function MainLayout() {
  const navigate = useNavigate();

  return (
    <div className="app">
      <Header />

      <div className="app__body">
        <Sidebar role={currentRole} onSignOut={() => navigate("/login")} />

        <main className="app__main">
          <div className="app__content">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

// Login stands on its own (no sidebar or top bar).
// There is no real sign-in yet, so Login simply opens the overview.
function LoginPage() {
  const navigate = useNavigate();
  const goToApp = () => navigate("/overview");

  return <Login onLogin={goToApp} onGoogleSignIn={goToApp} />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Outside the layout */}
        <Route path="/login" element={<LoginPage />} />

        {/* Inside the layout (sidebar + top bar) */}
        <Route element={<MainLayout />}>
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
        </Route>

        {/* The site now starts at the login page; unknown addresses go there too */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

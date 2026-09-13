import "./dashboard.css";

import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WizardChamber from "./components/WizardChamber";
import Explore from "./components/Explore";
import Features from "./components/Features";
import Footer from "./components/Footer";
import HousePage from "./components/HousePage";

import PrivateRoom from "./PrivateRoom";
import CreateRoom from "./CreateRoom";
import JoinRoom from "./JoinRoom";
import CommonRoom from "./CommonRoom";

import SignUp from "./SignUp";
import SignIn from "./SignIn";
import Leaderboard from "./components/Leaderboard";
import Tasks from "./Task";
import Resources from "./Resources";
import HostAssignments from "./HostAssignments";
import StudentAssignments from "./StudentAssignments";
import Calendar from "./Calendar";
import Settings from "./Settings";

import ProtectedRoute from "./ProtectedRoute";


function App() {

  return (

    <BrowserRouter basename="/StudyHub">

      <Routes>

        {/* =================================
                    PUBLIC DASHBOARD
                   ================================= */}

        <Route
          path="/"
          element={
            <>
              <Navbar />
              <Hero />
              <WizardChamber />
              <Explore />
              <Features />
              <Footer />
            </>
          }
        />


        {/* =================================
                    AUTHENTICATION
                   ================================= */}

        <Route
          path="/signup"
          element={<SignUp />}
        />

        <Route
          path="/login"
          element={<SignIn />}
        />


        {/* =================================
                    PROTECTED ROUTES
                   ================================= */}

        <Route
          path="/private-room"
          element={
            <ProtectedRoute>
              <PrivateRoom />
            </ProtectedRoute>
          }
        />

        <Route
          path="/create-room"
          element={
            <ProtectedRoute>
              <CreateRoom />
            </ProtectedRoute>
          }
        />

        <Route
          path="/join-room"
          element={
            <ProtectedRoute>
              <JoinRoom />
            </ProtectedRoute>
          }
        />

        <Route
          path="/common-room"
          element={
            <ProtectedRoute>
              <CommonRoom />
            </ProtectedRoute>
          }
        />

        <Route
          path="/resources"
          element={
            <ProtectedRoute>
              <Resources />
            </ProtectedRoute>
          }
        />

        <Route
          path="/tasks"
          element={
            <ProtectedRoute>
              <Tasks />
            </ProtectedRoute>
          }
        />

        <Route
          path="/leaderboard"
          element={
            <ProtectedRoute>
              <Leaderboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/host-assignments"
          element={
            <ProtectedRoute>
              <HostAssignments />
            </ProtectedRoute>
          }
        />

        <Route
          path="/assignments"
          element={
            <ProtectedRoute>
              <StudentAssignments />
            </ProtectedRoute>
          }
        />

        <Route
          path="/calendar"
          element={
            <ProtectedRoute>
              <Calendar />
            </ProtectedRoute>
          }
        />

        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          }
        />


        {/* =================================
                    HOUSE PAGE
                   ================================= */}

        {/* IMPORTANT:
                    This must stay LAST because
                    /:houseName is a dynamic route.
                */}

        <Route
          path="/:houseName"
          element={
            <ProtectedRoute>
              <HousePage />
            </ProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>

  );
}

export default App;
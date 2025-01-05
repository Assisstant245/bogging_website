import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/user_management/Users";
import SectionEditors from "./pages/user_management/SectionEditors";
import Manuscripts from "./pages/manu_management/Manuscripts";
import EicManuscripts from "./pages/manu_management/EicManuscripts";
import SeManuscripts from "./pages/manu_management/SeManuscripts";
import SeProManuscripts from "./pages/manu_management/SeProManuscripts";
import AcceptedManuscripts from "./pages/manu_management/AcceptedManuscripts";
import PreGalleyProof from "./pages/manu_management/PreGalleyProof";
import ReadyGalleyProof from "./pages/manu_management/ReadyGalleyProof";
import FinalGalleyProof from "./pages/manu_management/FinalGalleyProof";
import Publications from "./pages/manu_management/Publications";
import RejectedManuscripts from "./pages/manu_management/RejectedManuscripts";
import ReturnedManuscripts from "./pages/manu_management/ReturnedManuscripts";
import Categories from "./pages/manu_management/Categories";
import Blog from "./pages/manu_management/Blog";
import Login from "./pages/Login";
import Team from "./pages/user_management/Team"
import PrivateRoute from "./pages/auth/PrivateRoute"; // Import the PrivateRoute component
import DataGridExample from "./pages/DataGridEXAMPLE";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/DataGridExample" element={<DataGridExample />} />
        <Route path="/Login" element={<Login />} />
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/Users"
          element={
            <PrivateRoute>
              <Users />
            </PrivateRoute>
          }
        />
        <Route
          path="/Team"
          element={
            <PrivateRoute>
              <Team />
            </PrivateRoute>
          }
        />
        <Route
          path="/Categories"
          element={
            <PrivateRoute>
              <Categories />
            </PrivateRoute>
          }
        />
        <Route
          path="/Blog"
          element={
            <PrivateRoute>
              <Blog />
            </PrivateRoute>
          }
        />
        <Route
          path="/SectionEditors"
          element={
            <PrivateRoute>
              <SectionEditors />
            </PrivateRoute>
          }
        />
        <Route
          path="/Manuscripts"
          element={
            <PrivateRoute>
              <Manuscripts />
            </PrivateRoute>
          }
        />
        <Route
          path="/EicManuscripts"
          element={
            <PrivateRoute>
              <EicManuscripts />
            </PrivateRoute>
          }
        />
        <Route
          path="/SeManuscripts"
          element={
            <PrivateRoute>
              <SeManuscripts />
            </PrivateRoute>
          }
        />
        <Route
          path="/SeProManuscripts"
          element={
            <PrivateRoute>
              <SeProManuscripts />
            </PrivateRoute>
          }
        />
        <Route
          path="/AcceptedManuscripts"
          element={
            <PrivateRoute>
              <AcceptedManuscripts />
            </PrivateRoute>
          }
        />
        <Route
          path="/PreGalleyProof"
          element={
            <PrivateRoute>
              <PreGalleyProof />
            </PrivateRoute>
          }
        />
        <Route
          path="/ReadyGalleyProof"
          element={
            <PrivateRoute>
              <ReadyGalleyProof />
            </PrivateRoute>
          }
        />
        <Route
          path="/FinalGalleyProof"
          element={
            <PrivateRoute>
              <FinalGalleyProof />
            </PrivateRoute>
          }
        />
        <Route
          path="/Publications"
          element={
            <PrivateRoute>
              <Publications />
            </PrivateRoute>
          }
        />
        <Route
          path="/RejectedManuscripts"
          element={
            <PrivateRoute>
              <RejectedManuscripts />
            </PrivateRoute>
          }
        />
        <Route
          path="/ReturnedManuscripts"
          element={
            <PrivateRoute>
              <ReturnedManuscripts />
            </PrivateRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;

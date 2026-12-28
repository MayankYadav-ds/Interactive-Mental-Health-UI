import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "@/components/layout";
import Home from "@/pages/Home";
import MoodTracker from "@/pages/MoodTracker";
import Breathing from "@/pages/Breathing";
import Journal from "@/pages/Journal";
import Help from "@/pages/Help";
import Resources from "@/pages/Resources";
// Community, Student Reports, Admin Dashboard, and Admin Reports are
// temporarily disabled pending restyle to the new design system. Their
// original components live under src/components/ and will be converted
// to page files in a later step.

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="mood" element={<MoodTracker />} />
          <Route path="breathing" element={<Breathing />} />
          <Route path="journal" element={<Journal />} />
          <Route path="help" element={<Help />} />
        </Route>
        <Route path="resources" element={<Resources />} />
      </Routes>
    </BrowserRouter>
  );
}

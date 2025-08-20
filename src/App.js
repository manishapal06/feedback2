import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { FeedbackProvider } from "./context/FeedbackContext";
import FeedbackForm from "./pages/FeedbackForm";
import SummaryPage from "./pages/SummaryPage";

function App() {
  return (
    <FeedbackProvider>
      <Router>
        <Routes>
          <Route path="/" element={<FeedbackForm />} />
          <Route path="/summary" element={<SummaryPage />} />
        </Routes>
      </Router>
    </FeedbackProvider>
  );
}

export default App;

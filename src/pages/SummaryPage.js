import React, { useContext } from "react";
import { FeedbackContext } from "../context/FeedbackContext";

const SummaryPage = () => {
  const { feedback } = useContext(FeedbackContext);

  return (
    <div>
      <h1>Feedback Summary</h1>
      <p><b>Name:</b> {feedback.name}</p>
      <p><b>Email:</b> {feedback.email}</p>
      <p><b>Message:</b> {feedback.message}</p>
    </div>
  );
};

export default SummaryPage;

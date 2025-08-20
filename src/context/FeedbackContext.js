import React, { createContext, useState } from "react";

// Step 1: Create Context
export const FeedbackContext = createContext();

// Step 2: Provider component
export const FeedbackProvider = ({ children }) => {
  const [feedback, setFeedback] = useState({
    name: "",
    email: "",
    message: "",
  });

  return (
    <FeedbackContext.Provider value={{ feedback, setFeedback }}>
      {children}
    </FeedbackContext.Provider>
  );
};

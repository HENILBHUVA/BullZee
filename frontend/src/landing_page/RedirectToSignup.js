// RedirectToSignup.js
import React, { useEffect } from 'react';

const RedirectToSignup = () => {
  useEffect(() => {
    window.location.href = 'http://localhost:3001';  // Redirect to localhost link
  }, []);

  return <div>Redirecting...</div>;  // Optional: show a message while redirecting
};

export default RedirectToSignup;

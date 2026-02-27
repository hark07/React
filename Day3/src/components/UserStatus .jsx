import React, { useState } from "react";

const UserStatus = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="p-4">
      <p>
        {isLoggedIn ? "Welcome Back, User!" : "Hello, Guest! Please Log In."}
      </p>
      <button
        className="mt-2 bg-blue-500 text-white px-3 py-1 rounded"
        onClick={() => setIsLoggedIn(!isLoggedIn)}
      >
        {isLoggedIn ? "Log Out" : "Log In"}
      </button>
    </div>
  );
};

export default UserStatus;

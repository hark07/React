import React from "react";

const ProfileCard = ({ name, age, hobby }) => {
  const hours = new Date().getHours();
  const greeting = hours < 12 ? "Good Morning" : "Good Afternoon";

  return (
    <div className="p-5 border border-gray-300 rounded-md">
      <p className="font-bold mb-2">Profile Card</p>
      <div className="flex flex-col items-start">
        <h4 className="font-semibold text-green-400">Name: {name}</h4>
        <p className="text-blue-500">Age: {age}</p>
        <p className="text-blue-500">Hobby: {hobby}</p>
        <p className="text-blue-500">Greeting: {greeting}</p>
      </div>
    </div>
  );
};

export default ProfileCard;

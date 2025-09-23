import React from "react";
import "./VideoConference.css";
import { useState } from "react";
import { useCallback } from "react";
import { useSocket } from "../context/SocketProvider";

const VideoConference = () => {
  const [email, setEmail] = useState();
  const [room, setRoom] = useState();

  const socket = useSocket(); // Custom hook to access the socket instance

  // console.log(socket);


  const handleSubmitForm =  useCallback((e)=>{
    e.preventDefault();
    socket.emit("join_room", {email,room});
    console.log("Email",email);

    console.log("New Log Added By Subhash");
    // console.log("Email:", email);
    // console.log("Room Code:", room);
  }, [email, room, socket]);

  return (
    <div className="video-conference-container">
      <form action="" onSubmit={handleSubmitForm}>
        <h1>Video Conference Page</h1>
        <p>This is where the video conference feature will be implemented.</p>

        <input
          type="email"
          placeholder="Enter Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter Room Code"
          value={room}
          onChange={(e) => setRoom(e.target.value)}
        />

        <button>Enter Room</button>
      </form>
    </div>
  );
};

export default VideoConference;

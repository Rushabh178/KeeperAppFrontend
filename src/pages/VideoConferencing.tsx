// import React, { useState, useCallback, useEffect } from "react";
// import { useSocket } from "../context/SocketProvider";
// import { Link, useNavigate } from "react-router-dom";
// import "./VideoConferencing.css";

// const VideoConferencing: React.FC = () => {
//   const [email, setEmail] = useState("");
//   const [roomId, setRoomId] = useState("");
//   const socket = useSocket();
//   const navigate = useNavigate();

//   const handleSubmit = useCallback((e: React.FormEvent) => {
//     e.preventDefault();
//     socket.emit("room:join", { email, roomId });
//   }, [socket, email, roomId]);

//   const handleRoomJoin = useCallback((data: { email: string; roomId: string }) => {
//     navigate(`/room/${data.roomId}`);
//   }, [navigate]);

//   useEffect(() => {
//     socket.on("room:join", handleRoomJoin);
//     return () => socket.off("room:join", handleRoomJoin);
//   }, [socket, handleRoomJoin]);

//   return (
//     <div className="vc-lobby">
//       <form className="vc-card" onSubmit={handleSubmit}>
//         <h1>Join a Call</h1>
//         <label>Email</label>
//         <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com"/>
//         <label>Room ID</label>
//         <input type="text" required value={roomId} onChange={(e) => setRoomId(e.target.value)} placeholder="e.g., team-standup"/>
//         <button type="submit" className="vc-primary">Enter Room</button>
//       </form>
//       <Link to={'/book-appointment'} className="book-appo">Book Appointment</Link>
//     </div>
//   );
// };

// export default VideoConferencing;

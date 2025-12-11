// import React, { useState, useEffect, useCallback, useRef } from "react";
// import { useSocket } from "../context/SocketProvider";
// import PeerService from "../service/PeerService";  // Import PeerService
// import "./Room.css";

// const Room: React.FC = () => {
//   const socket = useSocket();
//   const [remoteSocketId, setRemoteSocketId] = useState<string | null>(null);
//   const [myStream, setMyStream] = useState<MediaStream | null>(null);
//   const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
//   const [isMuted, setIsMuted] = useState(false);
//   const [isCameraOff, setIsCameraOff] = useState(false);
//   const [inCall, setInCall] = useState(false);
//   const myVideoRef = useRef<HTMLVideoElement | null>(null);
//   const remoteVideoRef = useRef<HTMLVideoElement | null>(null);

//   // Initialize PeerService
//   const peer = PeerService;

//   // Start local media stream
//   const startLocalMedia = useCallback(async () => {
//     const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
//     setMyStream(stream);
//     return stream;
//   }, []);

//   // Handle user joining the room
//   const handleUserJoined = useCallback(({ id }: { id: string }) => {
//     setRemoteSocketId(id);
//   }, []);

//   // Call another user
//   const callUser = useCallback(async () => {
//     const stream = myStream ?? (await startLocalMedia());
//     peer.addTrack(stream);  // Add the local media stream to PeerService
//     const offer = await peer.getOffer();  // Get WebRTC offer
//     socket.emit("user:call", { to: remoteSocketId, offer });
//     setInCall(true);
//   }, [remoteSocketId, socket, myStream, startLocalMedia, peer]);

//   // Handle incoming call and answer
//   const handleIncomingCall = useCallback(
//     async ({ from, offer }: { from: string; offer: any }) => {
//       setRemoteSocketId(from);
//       const stream = myStream ?? (await startLocalMedia());
//       peer.addTrack(stream);
//       const answer = await peer.getAnswer(offer);
//       socket.emit("call:accepted", { to: from, answer });
//       setInCall(true);
//     },
//     [myStream, socket, startLocalMedia, peer]
//   );

//   // Handle accepted call
//   const handleCallAccepted = useCallback(async ({ answer }: { answer: any }) => {
//     await peer.setRemoteAnswer(answer);
//   }, [peer]);

//   // Handle ICE candidates
//   const handleRemoteIce = useCallback(async ({ candidate }: { candidate: any }) => {
//     await peer.addIceCandidate(candidate);
//   }, [peer]);

//   // Handle hangup
//   const handleHangup = useCallback(() => {
//     myStream?.getTracks().forEach((track) => track.stop());
//     remoteStream?.getTracks().forEach((track) => track.stop());
//     setMyStream(null);
//     setRemoteStream(null);
//     setInCall(false);
//     if (remoteSocketId) socket.emit("hangup", { to: remoteSocketId });
//   }, [myStream, remoteStream, remoteSocketId, socket]);

//   // Toggle mute/unmute
//   const toggleMute = useCallback(() => {
//     if (!myStream) return;
//     const audioTracks = myStream.getAudioTracks();
//     audioTracks.forEach((track) => (track.enabled = !track.enabled));
//     setIsMuted((prev) => !prev);
//   }, [myStream]);

//   // Toggle camera on/off
//   const toggleCamera = useCallback(() => {
//     if (!myStream) return;
//     const videoTracks = myStream.getVideoTracks();
//     videoTracks.forEach((track) => (track.enabled = !track.enabled));
//     setIsCameraOff((prev) => !prev);
//   }, [myStream]);

//   // Set local video stream to video element
//   useEffect(() => {
//     if (myVideoRef.current && myStream) {
//       myVideoRef.current.srcObject = myStream;
//     }
//   }, [myStream]);

//   // Set remote video stream to video element
//   useEffect(() => {
//     if (remoteVideoRef.current && remoteStream) {
//       remoteVideoRef.current.srcObject = remoteStream;
//     }
//   }, [remoteStream]);

//   // Handle events from PeerService and socket
//   useEffect(() => {
//     peer.onTrack((stream: MediaStream) => {
//       setRemoteStream(stream);  // Set remote stream when available
//     });

//     peer.onIceCandidate((candidate: RTCIceCandidate) => {
//       socket.emit("ice-candidate", { to: remoteSocketId, candidate });
//     });

//     socket.on("user:joined", handleUserJoined);
//     socket.on("incoming:call", handleIncomingCall);
//     socket.on("call:accepted", handleCallAccepted);
//     socket.on("ice-candidate", handleRemoteIce);
//     socket.on("hangup", () => {
//       myStream?.getTracks().forEach((track) => track.stop());
//       remoteStream?.getTracks().forEach((track) => track.stop());
//       setMyStream(null);
//       setRemoteStream(null);
//       setInCall(false);
//     });

//     return () => {
//       socket.off("user:joined", handleUserJoined);
//       socket.off("incoming:call", handleIncomingCall);
//       socket.off("call:accepted", handleCallAccepted);
//       socket.off("ice-candidate", handleRemoteIce);
//       socket.off("hangup");
//     };
//   }, [socket, handleUserJoined, handleIncomingCall, handleCallAccepted, handleRemoteIce, myStream, remoteStream]);

//   return (
//     <div className="vc-root">
//       <header className="vc-header">
//         <div className="vc-brand">Connect</div>
//         <div className="vc-status">{inCall ? "In Call" : remoteSocketId ? "Ready" : "Waiting"}</div>
//       </header>

//       <main className="vc-main">
//         <div className="vc-grid">
//           <div className="vc-card vc-local">
//             <video ref={myVideoRef} className="vc-video" autoPlay muted playsInline />
//             <div className="vc-overlay">
//               <div className="vc-label">You</div>
//             </div>
//           </div>
//           <div className="vc-card vc-remote">
//             <video ref={remoteVideoRef} className="vc-video" autoPlay playsInline />
//             <div className="vc-overlay">
//               <div className="vc-label">Remote</div>
//             </div>
//           </div>
//         </div>
//       </main>

//       <footer className="vc-footer">
//         <div className="vc-controls">
//           <button className={`vc-btn vc-mic ${isMuted ? "off" : ""}`} onClick={toggleMute} aria-label="Toggle microphone">
//             🎤 {isMuted ? "Unmute" : "Mute"}
//           </button>
//           <button className={`vc-btn vc-camera ${isCameraOff ? "off" : ""}`} onClick={toggleCamera} aria-label="Toggle camera">
//             📷 {isCameraOff ? "Camera On" : "Camera Off"}
//           </button>
//           <button className="vc-btn danger" onClick={handleHangup}>🔴 End</button>
//         </div>
//         <div className="vc-actions">
//           <button className="vc-primary" onClick={callUser} disabled={!remoteSocketId || inCall}>Call</button>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default Room;

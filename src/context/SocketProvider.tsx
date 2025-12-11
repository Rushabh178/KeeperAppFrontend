// import React, { createContext, useContext, useMemo } from "react";
// import { io } from "socket.io-client";

// // create context
// const SocketContext = createContext(null);

// // custom hook to use socket
// export const useSocket = () => {
//   return useContext(SocketContext);
// };

// export const SocketProvider = ({ children }) => {
//   // memoize socket instance so it’s created only once
//   const socket = useMemo(() => io("http://localhost:5000"), []);

//   return (
//     <SocketContext.Provider value={socket}>
//       {children}
//     </SocketContext.Provider>
//   );
// };

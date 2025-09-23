<<<<<<< HEAD
import React, { createContext, useContext, useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";

const SocketContext = createContext<Socket | null>(null);
export const useSocket = () => useContext(SocketContext)!;

export const SocketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    const s = io("http://localhost:5000", { transports: ["websocket"] });
    setSocket(s);
    return () => s.disconnect();
  }, []);

  if (!socket) return <div>Connecting…</div>;
  return <SocketContext.Provider value={socket}>{children}</SocketContext.Provider>;
=======
import React, { createContext, useContext, useMemo } from "react";
import { io } from "socket.io-client";

// create context
const SocketContext = createContext(null);

// custom hook to use socket
export const useSocket = () => {
  return useContext(SocketContext);
};

export const SocketProvider = ({ children }) => {
  // memoize socket instance so it’s created only once
  const socket = useMemo(() => io("http://localhost:5000"), []);

  return (
    <SocketContext.Provider value={socket}>
      {children}
    </SocketContext.Provider>
  );
>>>>>>> 50c071c825e699e6dfdfcf4432367489fb2f735c
};

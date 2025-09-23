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
};

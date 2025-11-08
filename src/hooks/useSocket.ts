import { useEffect, useRef } from "react";
import {io , Socket } from "socket.io-client";

export function useSocket(boardId: string){
    const socketRef = useRef<Socket>(null);

    useEffect(() => {
        const socket = io("http://localhost:4000");
        socket.emit("join-board",boardId);
        socketRef.current = socket;
        return () => { socket.disconnect(); };
    },[boardId]);

    return socketRef.current;
}
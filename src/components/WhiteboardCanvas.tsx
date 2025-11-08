import { useEffect, useRef } from "react";
import * as fabric from "fabric";
import { Socket } from "socket.io-client";

interface Props {
    socket: Socket;
    boardId: string;
}

export default function WhiteboardCanvas ({ socket, boardId } : Props) {
    const canvasRef = useRef<fabric.Canvas | null>(null);

    useEffect( () => {
        const canvas = new fabric.Canvas("board", {
            isDrawingMode: true,
            backgroundColor: "#fff",
        });
        if (canvas.freeDrawingBrush) {
            canvas.freeDrawingBrush.width = 3;
            canvas.freeDrawingBrush.color = "#000";
        }
        canvasRef.current = canvas;

        // Emit drawings
        canvas.on("path:created", (e) => {
            const path = e.path.toObject();
            socket.emit("draw", {boardId, stroke: path});            
        });
        socket.on("draw", (path) => {
            fabric.util.enlivenObjects([path]).then((objects) => {
                objects.forEach((object) => canvas.add(object as any));
            });
        });
        
        return () => {
            canvas.dispose();
            socket.off("draw");
        };
    }, [socket,boardId]);

    return(
        <div className="flex justify-center items-center">
        <canvas id="board" width={800} height={600} className="border shadow-lg"></canvas>
        </div>
    )

}
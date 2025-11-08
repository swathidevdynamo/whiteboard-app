import WhiteboardCanvas from "../components/WhiteboardCanvas";
import { useSocket } from "../hooks/useSocket";

export default function WhiteboardPage(){
    const boardId = "demo-board";
    const socket = useSocket(boardId);

    if(!socket) return <p>Connecting....</p>;

    return (
        <div className="p-4">
            <h2 className="text-xl font-semibold mb-2">Collaborative Whiteboard</h2>
            <WhiteboardCanvas socket={socket} boardId={boardId} />
        </div>
    )
}
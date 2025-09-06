import { useState } from "react";
import UseChatRoom from "./UseChatRoom";
import Button from "../../../../../component/Button";

type  ChatRoomProps = {
    roomId:string
}   

function ChatRoom({roomId}:ChatRoomProps){
    const [serverUrl,setServerUrl] = useState('https://localhost:1234');
    UseChatRoom({
        roomId: roomId,
        serverUrl: serverUrl
    });
    
    return (
        <>
            <label>
                Server URL:{' '}
                <input type="text" value={serverUrl}
                    onChange={(e)=>setServerUrl(e.target.value)}
                />
            </label>
            <h1>Welcome to the {roomId} room!</h1>
        </>
    );
}

export default function ChatApp(){
    const [show,setShow] = useState(false);
    const [roomId,setRoomId] = useState('general');
    return (
        <div>
            <label>
                Choose the chat room:{' '}
                <select value={roomId}
                    onChange={(e)=>setRoomId(e.target.value)}>
                    <option value="general">general</option>
                    <option value="travel">travel</option>
                    <option value="music">music</option>
                </select>
            </label>
            <Button onClick={()=>setShow(!show)} text={show?'Close chat':'Open chat'}></Button>
            { show && <hr/>}
            { show && <ChatRoom roomId={roomId}></ChatRoom>}
        </div>
    );
}
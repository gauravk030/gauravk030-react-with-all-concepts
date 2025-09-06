import { useEffect } from "react";
import createConnection from "./Chat";

type ChatPorps={
    serverUrl:string,
    roomId:string
}
export default function UseChatRoom({serverUrl,roomId}:ChatPorps){
    useEffect(()=>{
        const connection = createConnection(serverUrl,roomId);
        connection.connect();
        return ()=>{
            connection.disconnect();
        }
    },[serverUrl,roomId])
}
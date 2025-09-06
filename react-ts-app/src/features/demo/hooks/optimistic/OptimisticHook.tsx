import React, { useOptimistic,useState,useRef,startTransition,FormEvent,} from "react";
import { deliverMessage } from "./Action";

type Message = {
  text: string;
  sending?: boolean;
  key?: number;
};

type ThreadProps = {
  messages: Message[];
  sendMessageAction: (formData: FormData) => Promise<void>;
};

function Thread({ messages, sendMessageAction }: ThreadProps) {
  const formRef = useRef<HTMLFormElement>(null);

  function formAction(formData: FormData) {
    addOptimisticMessage(formData.get("message") as string);
    formRef.current?.reset();
    startTransition(async () => {
      await sendMessageAction(formData);
    });
  }

  const [optimisticMessages, addOptimisticMessage] = useOptimistic<Message[],string>(messages, (state, newMessage) => [
                                                      {
                                                        text: newMessage,
                                                        sending: true,
                                                      },
                                                      ...state,
                                                    ]);

  return (
    <>
      <form action={(formData) => formAction(formData as FormData)} ref={formRef}>
        <input type="text" name="message" placeholder="Hello!" />
        <button type="submit">Send</button>
      </form>
      {optimisticMessages.map((message, index) => (
        <div key={index}>
          {message.text}
          {!!message.sending && <small> (Sending...)</small>}
        </div>
      ))}
    </>
  );
}

export default function OptimisticHook() {
  const [messages, setMessages] = useState<Message[]>([
    { text: "Hello there!", sending: false, key: 1 },
  ]);

  async function sendMessageAction(formData: FormData) {
    const sentMessage = await deliverMessage(
      formData.get("message") as string
    );
    startTransition(() => {
      setMessages((messages) => [{ text: sentMessage }, ...messages]);
    });
  }

  return <Thread messages={messages} sendMessageAction={sendMessageAction} />;
}
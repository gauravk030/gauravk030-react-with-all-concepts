import { use, Suspense } from "react";

type MessageProps = {
  messagePromise: Promise<string>;
};

function Message({ messagePromise }: MessageProps) {
  const messageContent = use(messagePromise);
  return <p>Here is the message: {messageContent}</p>;
}

type MessageContainerProps = {
  messagePromise: Promise<string>;
};

export function MessageContainer({ messagePromise }: MessageContainerProps) {
  return (
    <Suspense fallback={<p>⌛Downloading message...</p>}>
      <Message messagePromise={messagePromise} />
    </Suspense>
  );
}

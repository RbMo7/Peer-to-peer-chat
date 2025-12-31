'use client';

import { FormEvent, useState } from "react";

interface ChatFormProps {
    onSendMessage: (message: string) => void;
}

const ChatForm = (props: ChatFormProps) => {
    // Props goes here
    const { onSendMessage } = props;

    // State goes here
    const [message, setMessage] = useState<string>('');

    // Handlers goes here
    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!message.trim()) return;
        onSendMessage(message);
        setMessage('');
    }

  return (
    <form method="POST" className="mt-4 flex gap-2" onSubmit={handleSubmit}>
      <input type="text" value={message} onChange={(e) => setMessage(e.target.value)} className="flex-1 px-4 border-2 py-2 rounded-lg focus:outline-none" placeholder="Type your message here..." />
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition">Send</button>
    </form>
  );
};

export default ChatForm;

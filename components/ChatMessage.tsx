import React from "react";

interface ChatMessageProps {
  isSystemMessage: boolean;
  isUserMessage: boolean;
  message: string;
  sender: string;
}

const ChatMessage = (props: ChatMessageProps) => {
  // Props goes here
  const { isSystemMessage, isUserMessage, message, sender } = props;

  return (
    <div
      className={`flex ${
        isSystemMessage
          ? "justify-center"
          : isUserMessage
          ? "justify-end"
          : "justify-start"
      } mb-4 items-center`}
    >
      <div
        className={`max-w-xs px-4 py-2 rounded-lg ${
          isSystemMessage
            ? "bg-gray-300 text-gray-800"
            : isUserMessage
            ? "bg-blue-500 text-white"
            : "bg-gray-400 text-gray-900"
        }`}
      >
        {!isSystemMessage && <p className="text-sm font-bold">{sender}</p>}
        <p>{message}</p>
      </div>
    </div>
  );
};

export default ChatMessage;

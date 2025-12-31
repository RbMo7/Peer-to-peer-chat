"use client";

import ChatForm from "@/components/ChatForm";
import ChatMessage from "@/components/ChatMessage";
import { useEffect, useState } from "react";
import { socket } from "@/lib/socketClient";


export default function Home() {
  // State goes here
  const [messages, setMessages] = useState<
    Array<{ sender: string; message: string }>
  >([]);
  const [room, setRoom] = useState<string>("");
  const [joined, setIsJoined] = useState<boolean>(false);
  const [username, setUsername] = useState<string>("");

  // Effect goes here
  useEffect(() => {
    socket.on("system-message", (message) => {
      setMessages((prevMessages) => [
        ...prevMessages,
        { sender: "system", message: message.message },
      ]);
    })

    socket.on("message", ((data) => {
      setMessages((prevMessages) => [
        ...prevMessages,
        data
      ]);
    }));

    return () => {
      socket.off("system-message");
    }
  }, [])

  // Handlers goes here
  const handleSendMessage = (message: string) => {
    console.debug("Message sent from Home page:", message);
    const data = { room, message, username };
    setMessages((prevMessages) => [
      ...prevMessages,
      { sender: username, message: message }
    ]);
    socket.emit("message", data);
  };

  const handleJoinRoom = () => {
    if (room && username) {
      socket.emit("join-room", {room, username});
      setIsJoined(true);
    }
  }

  return (
    <div className="flex mt-24 justify-center w-full">
      {!joined ? (
        <div className="w-full max-w-md mx-auto">
          <h1 className="mb-4 text-2xl font-bold">Join a Chat Room</h1>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleJoinRoom();
            }}
            className="flex flex-col gap-4"
          >
            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="px-4 py-2 border-2 rounded-lg focus:outline-none border-gray-300"
              required
            />
            <input
              type="text"
              placeholder="Enter room name"
              value={room}
              onChange={(e) => setRoom(e.target.value)}
              className="px-4 py-2 border-2 rounded-lg focus:outline-none border-gray-300"
              required
            />
            <button
              type="submit"
              className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
            >
              Join Room
            </button>
          </form>
        </div>
      ) : (
        <div className="w-full max-w-3xl mx-auto">
          <h1 className="mb-4 text-2xl font-bold">Room 1</h1>
          <div className="h-125 overflow-y-auto p-4 mb-4 bg-gray-200 border-2 rounded-lg border-gray-300">
            {messages.map((msg, index) => (
              <ChatMessage
                key={index}
                isSystemMessage={msg.sender === "system"}
                isUserMessage={msg.sender === username}
                message={msg.message}
                sender={msg.sender}
              />
            ))}
          </div>
          <ChatForm onSendMessage={handleSendMessage} />
        </div>
      )}
    </div>
  );
}

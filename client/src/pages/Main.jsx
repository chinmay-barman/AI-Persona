import { useEffect, useRef, useState } from "react";
import styles from "./Main.module.css";

import { VscSend } from "react-icons/vsc";
import Loading from "../components/Loading";
import GreetingWrapper from "../components/GreetingWrapper";
import MessageWrapper from "../components/MessageWrapper";
import { sendChatMessage } from "../services/chatApi";

function Main({ messages, setMessages }) {
  const [userInput, setUserInput] = useState("");
  const [loading, setLoading] = useState(false);

  const messageContainerRef = useRef(null);
  useEffect(() => {
    const container = messageContainerRef.current;
    if (container && messages.length > 0) {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  const handleRequest = async (e) => {
    if (!userInput.trim()) return;

    const userMessage = {
      id: Date.now(),
      role: "user",
      content: userInput,
    };
    setMessages((prevMessages) => [...prevMessages, userMessage]);
    setUserInput("");

    setLoading(true);
    try {
      const reply = await sendChatMessage(userMessage.content);
      const assistantReply = {
        id: Date.now(),
        role: "assistant",
        content: reply,
      };
      setMessages((prevMessages) => [...prevMessages, assistantReply]);
    } catch (error) {
      const assistantReply = {
        id: Date.now(),
        role: "assistant",
        content: "LLM error! try again later.",
      };
      setMessages((prevMessages) => [...prevMessages, assistantReply]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.mainContainer}>
      <div ref={messageContainerRef} className={styles.messageContainer}>
        {messages.length === 0 ? (
          <GreetingWrapper />
        ) : (
          <>
            {messages.map((message) => (
              <MessageWrapper key={message.id} message={message} />
            ))}
          </>
        )}
      </div>
      {loading && (
        <div className={styles.loadingArea}>
          <Loading />
        </div>
      )}
      <div className={styles.inputWrapper}>
        <div className={styles.inputContainer}>
          <textarea
            rows={2}
            placeholder="Ask Chinu"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyDown={(e)=>{
              if(e.key==="Enter" && !e.shiftKey){
                e.preventDefault();
                handleRequest();
              }
            }}
          />
          <button className={styles.sendButton} onClick={handleRequest}>
            <VscSend className={styles.sendButtonLogo} />
          </button>
        </div>
      </div>
    </main>
  );
}
export default Main;

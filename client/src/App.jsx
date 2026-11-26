import "./App.css";

import Header from "./sections/Header";
import Navbar from "./components/Navbar";
import Main from "./pages/Main";
import { useState } from "react";

function App() {
  const [messages, setMessages] = useState([]);
  const [isNavOpen, setIsNavOpen] = useState(false);

  return (
    <div className="app-container">
      <Header onMenuClick={() => setIsNavOpen(true)} />
      {isNavOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => setIsNavOpen(false)}
          aria-hidden="true"
        />
      )}
      <aside className={`sidebar ${isNavOpen ? "sidebar-open" : ""}`}>
        <Navbar setMessages={setMessages} onClose={() => setIsNavOpen(false)} />
      </aside>
      <Main
        messages={messages}
        setMessages={setMessages}
      />
    </div>
  );
}

export default App;

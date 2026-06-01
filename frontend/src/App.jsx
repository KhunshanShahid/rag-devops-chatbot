import { useState } from "react";
import axios from "axios";
const API = import.meta.env.VITE_API_BASE_URL;


export default function App() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const send = async () => {
    const res = await axios.get(`${API}/health`);;

    setMessages([
      ...messages,
      { role: "bot", text: res.data.status },
    ]);
  };

  return (
    <div>
      Amazon EC2
      <input value={input} onChange={(e) => setInput(e.target.value)} />
      <button onClick={send}>Send</button>

      {messages.map((m, i) => (
        <p key={i}>{m.text}</p>
      ))}
    </div>
  );
}
// src/App.js
import { useEffect, useState } from "react";
import { 
  auth, 
  loginWithGoogle, 
  logout, 
  sendMessage, 
  subscribeToMessages 
} from "./firebase";

function App() {
  const [user, setUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [roomId, setRoomId] = useState("general"); // default room
  const [rooms, setRooms] = useState(["general", "random", "help"]);

  useEffect(() => {
    const unsubscribeAuth = auth.onAuthStateChanged(setUser);
    return unsubscribeAuth;
  }, []);

  useEffect(() => {
    if (!roomId) return;
    const unsubscribe = subscribeToMessages(roomId, setMessages);
    return unsubscribe;
  }, [roomId]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    await sendMessage(roomId, text, user);
    setText("");
  };

  return (
    <div className="App" style={{ padding: 20 }}>
      <h1>🔥 Firebase Chat Rooms</h1>

      {!user ? (
        <button onClick={loginWithGoogle}>Sign in with Google</button>
      ) : (
        <>
          <div>
            <img 
              src={user.photoURL} 
              alt="avatar" 
              style={{ width: 40, borderRadius: "50%" }} 
            />
            <span>{user.displayName}</span>
            <button onClick={logout}>Logout</button>
          </div>

          {/* Room selection */}
          <div style={{ marginTop: 20 }}>
            <h3>Rooms</h3>
            {rooms.map((r) => (
              <button 
                key={r} 
                onClick={() => setRoomId(r)} 
                style={{ 
                  margin: "0 5px", 
                  fontWeight: r === roomId ? "bold" : "normal" 
                }}
              >
                {r}
              </button>
            ))}
          </div>

          {/* Messages */}
          <div 
            style={{ 
              marginTop: 20, 
              border: "1px solid #ccc", 
              padding: 10, 
              height: 300, 
              overflowY: "auto" 
            }}
          >
            {messages.map((msg) => (
              <div key={msg.id} style={{ margin: "10px 0" }}>
                <b>{msg.name}: </b> {msg.text}
              </div>
            ))}
          </div>

          {/* Send message */}
          <form onSubmit={handleSend} style={{ marginTop: 10 }}>
            <input 
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={`Message #${roomId}`}
            />
            <button type="submit">Send</button>
          </form>
        </>
      )}
    </div>
  );
}

export default App;







// // src/App.js
// import React, { useEffect, useState, useRef } from "react";
// import { auth, loginWithGoogle, logout, sendMessage, subscribeToMessages } from "./firebase";
// import { onAuthStateChanged } from "firebase/auth";
// import "./App.css"; // 👈 import your custom CSS

// function App() {
//   const [user, setUser] = useState(null);
//   const [messages, setMessages] = useState([]);
//   const [newMsg, setNewMsg] = useState("");
//   const messagesEndRef = useRef(null);

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (u) => setUser(u));
//     return unsubscribe;
//   }, []);

//   useEffect(() => {
//     const unsubscribe = subscribeToMessages(setMessages);
//     return unsubscribe;
//   }, []);

//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   const handleSend = async (e) => {
//     e.preventDefault();
//     if (!user) return alert("Please login first");
//     await sendMessage(newMsg, user);
//     setNewMsg("");
//   };

//   const formatTime = (ts) => {
//     if (!ts) return "";
//     try {
//       const date = ts.toDate ? ts.toDate() : new Date(ts);
//       return date.toLocaleTimeString();
//     } catch {
//       return "";
//     }
//   };

//   return (
//     <div className="app">
//       <h1 className="app-title">React + Firebase Chat</h1>

//       {!user ? (
//         <button onClick={loginWithGoogle} className="login-btn">
//           Login with Google
//         </button>
//       ) : (
//         <div className="chat-container">
//           <div className="chat-header">
//             <div className="user-info">
//               <img src={user.photoURL} alt="profile" className="avatar" />
//               <div>
//                 <div className="username">{user.displayName}</div>
//                 <div className="email">{user.email}</div>
//               </div>
//             </div>
//             <button onClick={logout} className="logout-btn">Logout</button>
//           </div>

//           <div className="messages" >
//             {messages.map((msg) => (
//               <div
//                 key={msg.id}
//                 className={`message ${msg.uid === user.uid ? "sent" : "received"}`}
//               >
//                 {msg.photo && <img src={msg.photo} alt="avatar" className="msg-avatar" />}
//                 <div className="message-content">
//                   <div className="msg-header">
//                     <span className="msg-name">{msg.name}</span>
//                     <span className="msg-time">{formatTime(msg.createdAt)}</span>
//                   </div>
//                   <div className="msg-text">{msg.text}</div>
//                 </div>
//               </div>
//             ))}
//             <div ref={messagesEndRef} />
//           </div>

//           <form onSubmit={handleSend} className="chat-input">
//             <input
//               value={newMsg}
//               onChange={(e) => setNewMsg(e.target.value)}
//               placeholder="Type a message..."
//               className="input-box"
//             />
//             <button type="submit" className="send-btn">Send</button>
//           </form>
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;








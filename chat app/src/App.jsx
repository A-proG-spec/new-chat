import React, { useState, useEffect } from 'react';
import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { auth, db } from './firebase';
import './App.css'; // import CSS

const App = () => {
  const [user, setUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");

  useEffect(() => {
    const q = query(collection(db, "messages"), orderBy("timeStamp"));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      setMessages(querySnapshot.docs.map((doc) => ({
        id: doc.id,
        data: doc.data()
      })));
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user || null);
    });
    return () => unsubscribe();
  }, []);

  const sendMessage = async () => {
    if (!newMessage.trim()) return;
    try {
      await addDoc(collection(db, "messages"), {
        uid: user.uid,
        photoURL: user.photoURL,
        displayName: user.displayName,
        text: newMessage,
        timeStamp: serverTimestamp()
      });
      setNewMessage("");
    } catch (error) {
      console.log(error);
    }
  };

  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      setUser(result.user);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className='app'>
      {user ? (
        <div className='chat-container'>
          <div className='user-info'>
            <span>Logged in as {user.displayName}</span>
            <button className='logout-btn' onClick={() => signOut(auth)}>Logout</button>
          </div>

          <div className='messages'>
            {messages.map(message => (
              <div key={message.id} className={`message ${message.data.uid === user.uid ? 'own' : ''}`}>
                <img src={message.data.photoURL} alt={message.data.displayName} className='avatar'/>
                <span className='message-text'>
                  <strong>{message.data.displayName}:</strong> {message.data.text}
                </span>
              </div>
            ))}
          </div>

          <div className='input-area'>
            <input
              type="text"
              value={newMessage}
              onChange={e => setNewMessage(e.target.value)}
              placeholder="Type a message..."
            />
            <button onClick={sendMessage}>
              <span className="material-icons">send</span>
            </button>

          </div>
        </div>
      ) : (
        <div className='login-container'>
          <button className='login-btn' onClick={handleGoogleLogin}>
            <span className="material-icons" style={{ marginRight: 8 }}></span>
            Login with Google
          </button>
        </div>
      )}
    </div>
  );
};

export default App;

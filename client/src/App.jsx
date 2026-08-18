import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Chat from "./pages/Chat";
import Home from "./pages/Home.jsx";
import Search from "./pages/Search";
function Landing() {
  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">
          <div className="logo-icon">C</div>
          <span>
            Connect<span className="highlight">X</span>
          </span>
        </div>

        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <a href="#security">Security</a>
        </div>

        <div className="nav-actions">
          <button className="login-btn">Log in</button>
          <button className="signup-btn">Get Started</button>
        </div>
      </nav>

      <main className="hero">
        <div className="hero-content">
          <div className="badge">
            <span className="status-dot"></span>
            Real-time communication
          </div>

          <h1>
            Connect with people.
            <br />
            <span>In real time.</span>
          </h1>

          <p>
            A modern communication platform designed to make
            conversations simple, fast, and meaningful.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">
              Start chatting →
            </button>

            <button className="secondary-btn">
              Explore features
            </button>
          </div>

          <div className="trust">
            <div className="avatars">
              <span>👩🏻</span>
              <span>👨🏻</span>
              <span>👩🏽</span>
              <span>👨🏽</span>
            </div>

            <p>Built for meaningful conversations</p>
          </div>
        </div>

        <div className="hero-preview">
          <div className="glow"></div>

          <div className="chat-window">
            <div className="chat-header">
              <div className="profile">
                <div className="avatar">A</div>

                <div>
                  <strong>Alex Johnson</strong>
                  <small>
                    <span></span> Online
                  </small>
                </div>
              </div>

              <div className="icons">
                <span>⌕</span>
                <span>⋮</span>
              </div>
            </div>

            <div className="messages">
              <div className="message received">
                Hey! How are you? 👋
                <small>10:28 AM</small>
              </div>

              <div className="message sent">
                I'm doing great! Working on something exciting 🚀
                <small>10:29 AM ✓✓</small>
              </div>

              <div className="message received">
                That sounds awesome!
                <small>10:30 AM</small>
              </div>

              <div className="message sent">
                Can't wait to show you 😄
                <small>10:30 AM ✓✓</small>
              </div>
            </div>

            <div className="message-input">
              <span>😊</span>
              <input
                type="text"
                placeholder="Type a message..."
                disabled
              />
              <button>➤</button>
            </div>
          </div>
        </div>
      </main>

      <section className="features" id="features">
        <div className="section-heading">
          <span>WHY CONNECTX</span>
          <h2>Everything you need to stay connected.</h2>
        </div>

        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Real-time messaging</h3>
            <p>
              Send and receive messages instantly with
              real-time communication.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Private & secure</h3>
            <p>
              Your conversations and personal information are protected.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">👥</div>
            <h3>Group conversations</h3>
            <p>
              Bring people together and collaborate through group conversations.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🌙</div>
            <h3>Beautiful experience</h3>
            <p>
              Enjoy a clean, responsive interface with light and dark themes.
            </p>
          </div>
        </div>
      </section>

      <footer>
        <div className="logo">
          <div className="logo-icon">C</div>
          <span>
            Connect<span className="highlight">X</span>
          </span>
        </div>

        <p>© 2026 ConnectX. Built with React.</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/chat" element={<Chat />} />
         <Route path="/home" element={<Home />} />
        <Route path="/search" element={<Search />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
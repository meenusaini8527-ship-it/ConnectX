import "./Chat.css";

function Chat() {
  return (
    <div className="chat-app">

      {/* SIDEBAR */}
      <aside className="chat-sidebar">

        <div className="sidebar-top">
          <div className="chat-logo">
            <div className="chat-logo-icon">C</div>
            <span>
              Connect<span>X</span>
            </span>
          </div>

          <button className="new-chat-btn">+</button>
        </div>

        <div className="search-box">
          <span>⌕</span>
          <input
            type="text"
            placeholder="Search conversations..."
          />
        </div>

        <div className="chat-list">

          <div className="chat-item active">
            <div className="chat-avatar">
              A
              <span className="online-dot"></span>
            </div>

            <div className="chat-info">
              <div className="chat-name">
                <strong>Alex Johnson</strong>
                <small>10:30 AM</small>
              </div>

              <p>Can't wait to show you 😄</p>
            </div>
          </div>

          <div className="chat-item">
            <div className="chat-avatar">
              S
            </div>

            <div className="chat-info">
              <div className="chat-name">
                <strong>Sarah Wilson</strong>
                <small>Yesterday</small>
              </div>

              <p>See you tomorrow!</p>
            </div>
          </div>

          <div className="chat-item">
            <div className="chat-avatar">
              M
            </div>

            <div className="chat-info">
              <div className="chat-name">
                <strong>Michael Brown</strong>
                <small>Mon</small>
              </div>

              <p>Thanks for your help!</p>
            </div>
          </div>

        </div>

        <div className="sidebar-profile">
          <div className="profile-avatar">M</div>

          <div>
            <strong>Meenu</strong>
            <small>● Online</small>
          </div>

          <button>⋮</button>
        </div>

      </aside>


      {/* MAIN CHAT */}
      <main className="chat-main">

        <header className="chat-topbar">

          <div className="current-user">
            <div className="current-avatar">
              A
              <span className="online-dot"></span>
            </div>

            <div>
              <h3>Alex Johnson</h3>
              <p>● Online</p>
            </div>
          </div>

          <div className="chat-actions">
            <button>⌕</button>
            <button>📞</button>
            <button>⋮</button>
          </div>

        </header>


        {/* MESSAGES */}
        <div className="messages-area">

          <div className="date-divider">
            <span>Today</span>
          </div>

          <div className="message received">
            <div className="message-bubble">
              Hey! How are you? 👋
              <small>10:28 AM</small>
            </div>
          </div>

          <div className="message sent">
            <div className="message-bubble">
              I'm doing great! Working on something exciting 🚀
              <small>10:29 AM ✓✓</small>
            </div>
          </div>

          <div className="message received">
            <div className="message-bubble">
              That sounds awesome!
              <small>10:30 AM</small>
            </div>
          </div>

          <div className="message sent">
            <div className="message-bubble">
              Can't wait to show you 😄
              <small>10:30 AM ✓✓</small>
            </div>
          </div>

        </div>


        {/* MESSAGE INPUT */}
        <div className="message-composer">

          <button>😊</button>

          <input
            type="text"
            placeholder="Type a message..."
          />

          <button>📎</button>

          <button className="send-btn">
            ➤
          </button>

        </div>

      </main>


      {/* RIGHT DETAILS PANEL */}
      <aside className="chat-details">

        <div className="details-header">
          <h3>Contact info</h3>
        </div>

        <div className="large-avatar">
          A
        </div>

        <h2>Alex Johnson</h2>
        <p className="details-status">● Online</p>

        <div className="details-section">

          <div>
            <span>📧</span>
            <p>
              <small>Email</small>
              alex@example.com
            </p>
          </div>

          <div>
            <span>📅</span>
            <p>
              <small>Joined</small>
              January 2026
            </p>
          </div>

        </div>

        <div className="details-actions">

          <button>
            🔔 &nbsp; Notifications
          </button>

          <button>
            🔍 &nbsp; Search messages
          </button>

          <button>
            🚫 &nbsp; Block contact
          </button>

        </div>

      </aside>

    </div>
  );
}

export default Chat;
import { useState } from "react";
import "./Home.css";
import { useNavigate } from "react-router-dom";

const Icon = ({ name, size = 24, strokeWidth = 2 }) => {
  const icons = {
    home: (
      <>
        <path d="M3 10.8 12 3l9 7.8" />
        <path d="M5.5 9.8V21h13V9.8" />
        <path d="M9.5 21v-6h5v6" />
      </>
    ),

    search: (
      <>
        <circle cx="11" cy="11" r="6.5" />
        <path d="m16 16 5 5" />
      </>
    ),

    explore: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="4" />
        <path d="m8 16 2.2-5.8L16 8l-2.2 5.8L8 16Z" />
      </>
    ),

    message: (
      <>
        <path d="M20 11.5a7.5 7.5 0 0 1-8 7.5 8.4 8.4 0 0 1-3.7-.8L4 20l1.2-3.7A7.2 7.2 0 0 1 4 11.5 7.5 7.5 0 0 1 12 4a7.5 7.5 0 0 1 8 7.5Z" />
      </>
    ),

    heart: (
      <path d="M20.8 8.8c0 5.5-8.8 10.7-8.8 10.7S3.2 14.3 3.2 8.8A4.8 4.8 0 0 1 12 6.1a4.8 4.8 0 0 1 8.8 2.7Z" />
    ),

    plus: (
      <>
        <path d="M12 5v14" />
        <path d="M5 12h14" />
      </>
    ),

    profile: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4.5 21a7.5 7.5 0 0 1 15 0" />
      </>
    ),

    menu: (
      <>
        <path d="M4 7h16" />
        <path d="M4 12h16" />
        <path d="M4 17h16" />
      </>
    ),

    settings: (
      <>
        <circle cx="12" cy="12" r="3.2" />
        <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V22h-2.6v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1-1.8-1.8.1-.1A1.7 1.7 0 0 0 8 15a1.7 1.7 0 0 0-1.5-1H6v-2.6h.1A1.7 1.7 0 0 0 8 10a1.7 1.7 0 0 0-.3-1.9l-.1-.1 1.8-1.8.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.5V5H15v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1 1.8 1.8-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.5 1h.1V14h-.1a1.7 1.7 0 0 0-1.5 1Z" />
      </>
    ),

    moon: (
      <path d="M20 15.2A8.5 8.5 0 0 1 8.8 4 8.5 8.5 0 1 0 20 15.2Z" />
    ),

    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2" />
        <path d="M12 20v2" />
        <path d="m4.9 4.9 1.4 1.4" />
        <path d="m17.7 17.7 1.4 1.4" />
        <path d="M2 12h2" />
        <path d="M20 12h2" />
        <path d="m4.9 19.1 1.4-1.4" />
        <path d="m17.7 6.3 1.4-1.4" />
      </>
    ),

    bookmark: (
      <path d="M6 4.5A2.5 2.5 0 0 1 8.5 2h7A2.5 2.5 0 0 1 18 4.5V21l-6-3.5L6 21V4.5Z" />
    ),

    share: (
      <>
        <path d="m21 3-7.2 18-3.1-7.7L3 10.2 21 3Z" />
        <path d="M10.7 13.3 21 3" />
      </>
    ),

    comment: (
      <path d="M20 11.5a7.5 7.5 0 0 1-8 7.5 8.4 8.4 0 0 1-3.7-.8L4 20l1.2-3.7A7.2 7.2 0 0 1 4 11.5 7.5 7.5 0 0 1 12 4a7.5 7.5 0 0 1 8 7.5Z" />
    ),

    more: (
      <>
        <circle cx="5" cy="12" r="1" fill="currentColor" />
        <circle cx="12" cy="12" r="1" fill="currentColor" />
        <circle cx="19" cy="12" r="1" fill="currentColor" />
      </>
    ),
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="ui-icon"
    >
      {icons[name]}
    </svg>
  );
};

const stories = [
  { name: "Your story", letter: "M", own: true },
  { name: "Alex", letter: "A" },
  { name: "Sarah", letter: "S" },
  { name: "Rahul", letter: "R" },
  { name: "Neha", letter: "N" },
  { name: "Michael", letter: "M" },
  { name: "Shivam", letter: "S" },
];

const suggestions = [
  { name: "Alex Johnson", username: "alexjohnson" },
  { name: "Sarah Wilson", username: "sarah_w" },
  { name: "Neha Chaudhary", username: "neha_chaudhary" },
  { name: "Rahul Saini", username: "rahul_saini" },
  { name: "Michael Brown", username: "michael_b" },
];

const posts = [
  {
    id: 1,
    user: "Alex Johnson",
    username: "alexjohnson",
    letter: "A",
    time: "2h",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85",
    caption:
      "Building something exciting today 🚀 Sometimes the best ideas start with a simple thought.",
    likes: "1,248",
    comments: "84",
  },
  {
    id: 2,
    user: "Sarah Wilson",
    username: "sarah_w",
    letter: "S",
    time: "5h",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85",
    caption:
      "A productive workspace and a fresh cup of coffee ☕✨",
    likes: "892",
    comments: "41",
  },
];

function Home() {
  const [darkMode, setDarkMode] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [likedPosts, setLikedPosts] = useState([]);
  const [savedPosts, setSavedPosts] = useState([]);
  const [followedUsers, setFollowedUsers] = useState([]);
  const [showMore, setShowMore] = useState(false);

  const navigate = useNavigate();

  const toggleLike = (id) => {
    setLikedPosts((current) =>
      current.includes(id)
        ? current.filter((postId) => postId !== id)
        : [...current, id]
    );
  };

  const toggleSave = (id) => {
    setSavedPosts((current) =>
      current.includes(id)
        ? current.filter((postId) => postId !== id)
        : [...current, id]
    );
  };

  const toggleFollow = (username) => {
    setFollowedUsers((current) =>
      current.includes(username)
        ? current.filter((item) => item !== username)
        : [...current, username]
    );
  };

  return (
    <div className={`home-page ${darkMode ? "dark" : ""}`}>

      {/* LEFT SIDEBAR */}
      <aside className="home-sidebar">

        <div className="brand">
          <div className="brand-mark">C</div>
          <span>
            Connect<span>X</span>
          </span>
        </div>

        <nav className="main-nav">

          <button className="nav-item active">
            <Icon name="home" />
            <span>Home</span>
          </button>

          <button className="nav-item"  onClick={() => navigate("/search")}>
            <Icon name="search" size={21} />
            <span>Search</span>
         </button>

          <button className="nav-item">
            <Icon name="explore" />
            <span>Explore</span>
          </button>

          <button className="nav-item">
            <Icon name="message" />
            <span>Messages</span>
            <b className="notification-count">3</b>
          </button>

          <button className="nav-item">
            <Icon name="heart" />
            <span>Notifications</span>
          </button>

          <button className="nav-item">
            <Icon name="plus" />
            <span>Create</span>
          </button>

          <button className="nav-item">
            <div className="nav-profile-avatar">M</div>
            <span>Profile</span>
          </button>

        </nav>

        <div className="sidebar-bottom">

          <button
            className="nav-item"
            onClick={() => setDarkMode(!darkMode)}
          >
            <Icon name={darkMode ? "sun" : "moon"} />
            <span>{darkMode ? "Light mode" : "Dark mode"}</span>
          </button>

          <button className="nav-item settings-nav-item">
            <Icon name="settings" />
            <span>Settings</span>
          </button>

          <div className="more-wrapper">

           {showMore && (
           <div className="more-menu">
             <button className="more-menu-item">
               <span className="more-menu-icon">⚙</span>
               <span>Settings</span>
             </button>
             <button className="more-menu-item">
               <span className="more-menu-icon">◫</span>
               <span>Your activity</span>
             </button>

              <button className="more-menu-item">
               <span className="more-menu-icon">♡</span>
               <span>Saved</span>
             </button>
 
              <button className="more-menu-item">
                <span className="more-menu-icon">◔</span>
               <span>Switch appearance</span>
             </button>

             <button className="more-menu-item">
               <span className="more-menu-icon">▣</span>
               <span>Scheduled content</span>
             </button>

             <button className="more-menu-item">
                <span className="more-menu-icon">!</span>
               <span>Report a problem</span>
             </button>

             <div className="more-divider"></div>
             <button className="more-menu-item">
                <span>Switch accounts</span>
             </button>
             <div className="more-divider"></div>

             <button className="more-menu-item logout">
               <span>Log out</span>
             </button>

            </div>
           )}

            <button
            className={`sidebar-item ${showMore ? "more-active" : ""}`}
             onClick={() => setShowMore(!showMore)}
             >
            <span className="sidebar-icon">☰</span>
             <span>More</span>
             </button>

          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="home-content">

        {/* MOBILE HEADER */}
        <header className="mobile-header">
          <div className="brand">
            <div className="brand-mark">C</div>
            <span>
              Connect<span>X</span>
            </span>
          </div>

          <button onClick={() => setSearchOpen(true)}>
            <Icon name="search" size={22} />
          </button>
        </header>

        {/* STORIES */}
        <section className="stories">

          <div className="stories-header">
            <h2>Stories</h2>
            <button>See all</button>
          </div>

          <div className="story-list">

            {stories.map((story, index) => (
              <div className="story" key={story.name}>

                <div
                  className={`story-ring ${
                    story.own ? "story-own" : ""
                  }`}
                 >
                  <div className="story-avatar">
                    {story.letter}
                  </div>

                  {story.own && (
                    <span className="story-add">+</span>
                  )}
                </div>

                <span>
                  {index === 0 ? "Your story" : story.name}
                </span>

              </div>
            ))}

          </div>
        </section>

        {/* FEED */}
        <section className="feed">

          {posts.map((post) => {

            const liked = likedPosts.includes(post.id);
            const saved = savedPosts.includes(post.id);

            return (
              <article className="post-card" key={post.id}>

                <div className="post-header">

                  <div className="post-user">

                    <div className="post-avatar">
                      {post.letter}
                    </div>

                    <div>
                      <strong>{post.user}</strong>
                      <span>
                        @{post.username} · {post.time}
                      </span>
                    </div>

                  </div>

                  <button className="more-btn">
                    <Icon name="more" size={20} />
                  </button>

                </div>

                <div className="post-image-wrapper">
                  <img
                    src={post.image}
                    alt={`${post.user} post`}
                    className="post-image"
                  />
                </div>

                <div className="post-actions">

                  <div className="post-actions-left">

                    <button
                      className={liked ? "liked" : ""}
                      onClick={() => toggleLike(post.id)}
                    >
                      <Icon name="heart" />
                    </button>

                    <button>
                      <Icon name="comment" />
                    </button>

                    <button>
                      <Icon name="share" />
                    </button>

                  </div>

                  <button
                    className={saved ? "saved" : ""}
                    onClick={() => toggleSave(post.id)}
                  >
                    <Icon name="bookmark" />
                  </button>

                </div>

                <div className="post-info">

                  <strong>
                    {liked
                      ? `${Number(post.likes.replace(",", "")) + 1}`
                      : post.likes}{" "}
                    likes
                  </strong>

                  <p>
                    <b>{post.username}</b>{" "}
                    {post.caption}
                  </p>

                  <button className="comments-link">
                    View all {post.comments} comments
                  </button>

                </div>

              </article>
            );
          })}

        </section>

      </main>

      {/* RIGHT SIDEBAR */}
      <aside className="right-sidebar">

        <div className="current-profile">

          <div className="profile-large">
            M
          </div>

          <div className="profile-details">
            <strong>Meenu Saini</strong>
            <span>@its_meenu_8527</span>
          </div>

          <button>Switch</button>

        </div>

        <div className="suggestions-heading">
          <strong>Suggested for you</strong>
          <button>See all</button>
        </div>

        <div className="suggestions-list">

          {suggestions.map((user) => {

            const followed = followedUsers.includes(
              user.username
            );

            return (
              <div className="suggestion" key={user.username}>

                <div className="suggestion-avatar">
                  {user.name.charAt(0)}
                </div>

                <div className="suggestion-info">
                  <strong>{user.name}</strong>
                  <span>@{user.username}</span>
                  <small>Suggested for you</small>
                </div>

                <button
                  className={followed ? "following" : ""}
                  onClick={() =>
                    toggleFollow(user.username)
                  }
                >
                  {followed ? "Following" : "Follow"}
                </button>

              </div>
            );
          })}

        </div>

        <footer className="home-footer">
          <span>About</span>
          <span>Help</span>
          <span>Privacy</span>
          <span>Terms</span>
          <span>Contact</span>

          <p>© 2026 ConnectX</p>
        </footer>

      </aside>

      {/* MOBILE BOTTOM NAV */}
      <nav className="mobile-bottom-nav">

        <button className="active">
          <Icon name="home" size={22} />
        </button>

        <button onClick={() => setSearchOpen(true)}>
          <Icon name="search" size={22} />
        </button>

        <button>
          <Icon name="plus" size={23} />
        </button>

        <button>
          <Icon name="heart" size={22} />
        </button>

        <button>
          <div className="mobile-profile">M</div>
        </button>

      </nav>

      {/* SEARCH OVERLAY */}
      {searchOpen && (
        <div
          className="search-overlay"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="search-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="search-modal-header">
              <h2>Search</h2>

              <button
                onClick={() => setSearchOpen(false)}
              >
                ×
              </button>
            </div>

            <div className="search-input-wrapper">
              <Icon name="search" size={20} />

              <input
                autoFocus
                type="text"
                placeholder="Search people..."
              />
            </div>

            <p className="search-empty">
              Search for people on ConnectX
            </p>

          </div>
        </div>
      )}

    </div>
  );
}

export default Home;
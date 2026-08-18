
import { useState } from "react";
import "./Search.css";

function Search() {
  const [search, setSearch] = useState("");
  const [followedUsers, setFollowedUsers] = useState([]);

  const users = [
    {
      id: 1,
      username: "alexjohnson",
      name: "Alex Johnson",
      avatar: "A",
    },
    {
      id: 2,
      username: "sarahwilson",
      name: "Sarah Wilson",
      avatar: "S",
    },
    {
      id: 3,
      username: "michaelbrown",
      name: "Michael Brown",
      avatar: "M",
    },
    {
      id: 4,
      username: "jessicaw",
      name: "Jessica Williams",
      avatar: "J",
    },
    {
      id: 5,
      username: "ryan_davis",
      name: "Ryan Davis",
      avatar: "R",
    },
  ];

  const filteredUsers = users.filter((user) => {
    const value = search.toLowerCase().trim();

    return (
      user.username.toLowerCase().includes(value) ||
      user.name.toLowerCase().includes(value)
    );
  });

  const toggleFollow = (id) => {
    setFollowedUsers((prev) =>
      prev.includes(id)
        ? prev.filter((userId) => userId !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="search-page">

      {/* ================= SIDEBAR ================= */}

      <aside className="search-sidebar">

        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">C</div>
          <span>
            Connect<span>X</span>
          </span>
        </div>

        <nav className="sidebar-nav">

          <button
            className="sidebar-item"
            onClick={() => (window.location.href = "/home")}
          >
            <span className="sidebar-icon">⌂</span>
            <span>Home</span>
          </button>

          <button className="sidebar-item active">
            <span className="sidebar-icon">⌕</span>
            <span>Search</span>
          </button>

          <button className="sidebar-item">
            <span className="sidebar-icon">▣</span>
            <span>Explore</span>
          </button>

          <button className="sidebar-item">
            <span className="sidebar-icon">♡</span>
            <span>Messages</span>
            <span className="message-badge">3</span>
          </button>

          <button className="sidebar-item">
            <span className="sidebar-icon">♡</span>
            <span>Notifications</span>
          </button>

          <button className="sidebar-item">
            <span className="sidebar-icon">＋</span>
            <span>Create</span>
          </button>

          <button className="sidebar-item">
            <span className="profile-mini">M</span>
            <span>Profile</span>
          </button>

        </nav>

        <div className="sidebar-bottom">

          <button className="sidebar-item">
            <span className="sidebar-icon">☾</span>
            <span>Dark mode</span>
          </button>

          <button className="sidebar-item">
            <span className="sidebar-icon">⚙</span>
            <span>Settings</span>
          </button>

          <button className="sidebar-item">
            <span className="sidebar-icon">☰</span>
            <span>More</span>
          </button>

        </div>

      </aside>


      {/* ================= MAIN SEARCH ================= */}

      <main className="search-main">

        <div className="search-container">

          <div className="search-heading">
            <h1>Search</h1>
            <p>Find people and connect with them.</p>
          </div>


          {/* SEARCH BOX */}

          <div className="main-search-box">

            <span className="search-icon">⌕</span>

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search people..."
              autoFocus
            />

            {search && (
              <button
                className="clear-search"
                onClick={() => setSearch("")}
              >
                ×
              </button>
            )}

          </div>


          {/* ================= RESULTS ================= */}

           
        </div>
       /* ================= SEARCH CONTENT ================= */

        <div className="search-content">

          {/* EXPLORE GRID - SHOW WHEN SEARCH IS EMPTY */}
         {!search && (
          <div className="explore-grid">

           <div className="explore-item explore-tall">
              <img  src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80" alt="Explore"/>
             <div className="explore-overlay">
             <span>♡ 1.2K</span>
              <span>💬 86</span>
           </div>
         </div>

          <div className="explore-item">
            <img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=80" alt="Explore" />
           <div className="explore-overlay">
             <span>♡ 945</span>
             <span>💬 42</span>
           </div>
         </div>

          <div className="explore-item explore-wide">
           <img  src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=80" alt="Explore" />
           <div className="explore-overlay">
             <span>♡ 2.1K</span>
             <span>💬 103</span>
           </div>
         </div>

          <div className="explore-item">
           <img  src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80"  alt="Explore"/>
           <div className="explore-overlay">
             <span>♡ 876</span>
             <span>💬 31</span>
           </div>
          </div>

          <div className="explore-item explore-tall">
           <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80" alt="Explore" />
           <div className="explore-overlay">
             <span>♡ 1.7K</span>
             <span>💬 72</span>
           </div>
         </div>

          <div className="explore-item">
           <img src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=800&q=80" alt="Explore" />
           <div className="explore-overlay">
             <span>♡ 2.3K</span>
             <span>💬 91</span>
           </div>
         </div>

         <div className="explore-item">
           <img src="https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=800&q=80" alt="Explore"/>
            <div className="explore-overlay">
             <span>♡ 1.4K</span>
             <span>💬 57</span>
           </div>
         </div>

          <div className="explore-item explore-wide">
           <img  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1000&q=80" alt="Explore" />
           <div className="explore-overlay">
             <span>♡ 3.2K</span>
             <span>💬 124</span>
            </div>
         </div>

          <div className="explore-item">
           <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80" alt="Explore" />
            <div className="explore-overlay">
              <span>♡ 987</span>
              <span>💬 45</span>
           </div>
          </div>

        </div>
        )}
       {/* ================= SEARCH RESULTS ================= */}

        {search && (
        <div className="search-results">

          {filteredUsers.length === 0 && (
          <div className="no-results">
          <div>⌕</div>

          <h3>No users found</h3>

          <p>
            Try searching with another name or username.
          </p>
        </div>
        )}

        {filteredUsers.length > 0 && (
        <>
          <div className="results-title">
            People
          </div>

          {filteredUsers.map((user) => {

            const isFollowed =
              followedUsers.includes(user.id);

            return (
              <div
                className="user-result"
                key={user.id}
              >

                <div className="user-result-info">

                  <div className="result-avatar">
                    {user.avatar}
                  </div>

                  <div className="result-user-text">

                    <strong>
                      {user.username}
                    </strong>

                    <span>
                      {user.name}
                    </span>

                  </div>

                </div>

                <button
                  className={
                    isFollowed
                      ? "follow-btn following"
                      : "follow-btn"
                  }
                  onClick={() =>
                    toggleFollow(user.id)
                  }
                >
                  {isFollowed
                    ? "Following"
                    : "Follow"}
                </button>

                </div>
                );
                })}
               </>
              )}
           </div>
          )}

        </div>

      </main>

    </div>
  );
}

export default Search;


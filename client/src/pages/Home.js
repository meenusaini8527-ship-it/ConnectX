// Home.js

export const stories = [
  {
    id: 1,
    name: "Your story",
    letter: "+",
    own: true,
  },
  {
    id: 2,
    name: "Alex",
    letter: "A",
    color: "purple",
  },
  {
    id: 3,
    name: "Sarah",
    letter: "S",
    color: "pink",
  },
  {
    id: 4,
    name: "Michael",
    letter: "M",
    color: "blue",
  },
  {
    id: 5,
    name: "Riya",
    letter: "R",
    color: "orange",
  },
  {
    id: 6,
    name: "Karan",
    letter: "K",
    color: "green",
  },
];

export const posts = [
  {
    id: 1,
    name: "Alex Johnson",
    username: "@alexjohnson",
    letter: "A",
    color: "purple",
    time: "2h",
    text: "Working on something exciting today 🚀 Can't wait to share it with everyone!",
    hasImage: true,
    likes: 128,
    comments: 24,
    liked: false,
    saved: false,
  },
  {
    id: 2,
    name: "Sarah Wilson",
    username: "@sarahwilson",
    letter: "S",
    color: "pink",
    time: "5h",
    text: "Beautiful day to create something new ✨",
    hasImage: false,
    likes: 86,
    comments: 12,
    liked: false,
    saved: false,
  },
  {
    id: 3,
    name: "Michael Brown",
    username: "@michaelbrown",
    letter: "M",
    color: "blue",
    time: "7h",
    text: "Small progress is still progress. Keep going 💜",
    hasImage: false,
    likes: 64,
    comments: 8,
    liked: false,
    saved: false,
  },
];

export const suggestions = [
  {
    id: 1,
    name: "Aman Sharma",
    username: "@amansharma",
    letter: "A",
    color: "purple",
  },
  {
    id: 2,
    name: "Riya Singh",
    username: "@riyasingh",
    letter: "R",
    color: "pink",
  },
  {
    id: 3,
    name: "Karan Verma",
    username: "@karanverma",
    letter: "K",
    color: "blue",
  },
];

export const onlineUsers = [
  {
    id: 1,
    name: "Alex Johnson",
    letter: "A",
    color: "purple",
  },
  {
    id: 2,
    name: "Sarah Wilson",
    letter: "S",
    color: "pink",
  },
];

document.addEventListener("DOMContentLoaded", () => {
  /* =========================
     LIKE BUTTON
  ========================= */

  const likeButtons = document.querySelectorAll(
    ".like-btn, .action-like"
  );

  likeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      button.classList.toggle("active");

      const icon = button.querySelector("svg");

      if (button.classList.contains("active")) {
        button.style.color = "#ff3040";

        if (icon) {
          icon.style.fill = "#ff3040";
        }
      } else {
        button.style.color = "";
        
        if (icon) {
          icon.style.fill = "none";
        }
      }
    });
  });


  /* =========================
     SAVE BUTTON
  ========================= */

  const saveButtons = document.querySelectorAll(
    ".save-btn, .action-save"
  );

  saveButtons.forEach((button) => {
    button.addEventListener("click", () => {
      button.classList.toggle("active");

      if (button.classList.contains("active")) {
        button.style.color = "#4f46e5";
      } else {
        button.style.color = "";
      }
    });
  });


  /* =========================
     POST MENU
  ========================= */

  const menuButtons = document.querySelectorAll(
    ".more-btn, .post-more"
  );

  menuButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();

      const menu = button.parentElement.querySelector(
        ".post-menu"
      );

      if (menu) {
        menu.classList.toggle("show");
      }
    });
  });


  /* =========================
     CLOSE MENU
  ========================= */

  document.addEventListener("click", () => {
    document
      .querySelectorAll(".post-menu.show")
      .forEach((menu) => {
        menu.classList.remove("show");
      });
  });


  /* =========================
     SEARCH
  ========================= */

  const searchInput = document.querySelector(
    ".home-search input, .search-input"
  );

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const value = searchInput.value.toLowerCase().trim();

      const users = document.querySelectorAll(
        ".search-user, .user-card"
      );

      users.forEach((user) => {
        const text = user.textContent.toLowerCase();

        if (text.includes(value)) {
          user.style.display = "";
        } else {
          user.style.display = "none";
        }
      });
    });
  }


  /* =========================
     STORY CLICK EFFECT
  ========================= */

  const stories = document.querySelectorAll(
    ".story, .story-item"
  );

  stories.forEach((story) => {
    story.addEventListener("click", () => {
      story.classList.add("story-viewed");

      setTimeout(() => {
        story.classList.remove("story-viewed");
      }, 1000);
    });
  });


  /* =========================
     DOUBLE CLICK POST = LIKE
  ========================= */

  const posts = document.querySelectorAll(
    ".post-card, .post"
  );

  posts.forEach((post) => {
    post.addEventListener("dblclick", () => {

      const likeButton = post.querySelector(
        ".like-btn, .action-like"
      );

      if (likeButton) {
        likeButton.click();
      }

    });
  });


  /* =========================
     ESCAPE = CLOSE MENUS
  ========================= */

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      document
        .querySelectorAll(".post-menu.show")
        .forEach((menu) => {
          menu.classList.remove("show");
        });
    }
  });
});

// export default Home;
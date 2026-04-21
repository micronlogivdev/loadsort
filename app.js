const data = {
  onboarding: [
    {
      title: 'Share moments you love',
      subtitle: 'Post photos, stories, and updates from your day.',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1000&q=80',
    },
    {
      title: 'Connect with people',
      subtitle: 'Follow friends, creators, and communities you care about.',
      image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1000&q=80',
    },
    {
      title: 'Chat in real time',
      subtitle: 'Send messages, react quickly, and keep conversations flowing.',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1000&q=80',
    },
  ],
  stories: [
    { id: 1, name: 'Lena', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80' },
    { id: 2, name: 'James', image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400&q=80' },
    { id: 3, name: 'Anya', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80' },
    { id: 4, name: 'Tom', image: 'https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=400&q=80' },
  ],
  posts: [
    {
      id: 1,
      user: 'Lena Moore',
      time: '2 min ago',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1000&q=80',
      caption: 'Golden hour in the mountains 🏔️',
      likes: 247,
      comments: 18,
      liked: false,
      saved: false,
    },
    {
      id: 2,
      user: 'James Park',
      time: '15 min ago',
      image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1000&q=80',
      caption: 'Weekend escape ✈️ somewhere beautiful',
      likes: 512,
      comments: 34,
      liked: false,
      saved: false,
    },
  ],
  chats: [
    { id: 1, name: 'Lena Moore', last: 'See you there!', unread: 2, online: true },
    { id: 2, name: 'James Park', last: 'That looks amazing 🔥', unread: 0, online: true },
    { id: 3, name: 'Anya Bell', last: 'Thanks for sharing!', unread: 1, online: false },
  ],
};

const state = {
  screen: 'splash',
  tab: 'home',
  onboardingStep: 0,
  activeStory: null,
  activeChat: null,
  thread: [
    { me: false, text: 'Hey! Loved your last post 🌄', time: '10:02 AM' },
    { me: true, text: 'Thanks! It was an incredible view.', time: '10:04 AM' },
  ],
};

const app = document.getElementById('app');

function render() {
  if (state.screen === 'splash') return renderSplash();
  if (state.screen === 'onboarding') return renderOnboarding();
  return renderMainApp();
}

function renderSplash() {
  app.innerHTML = `
    <section class="splash">
      <div class="logo-card">Y</div>
      <h1>Yozily</h1>
      <p>Social prototype turned into a web app</p>
      <div class="loader"></div>
    </section>
  `;
  setTimeout(() => {
    if (state.screen === 'splash') {
      state.screen = 'onboarding';
      render();
    }
  }, 1400);
}

function renderOnboarding() {
  const slide = data.onboarding[state.onboardingStep];
  app.innerHTML = `
    <section class="onboarding" style="background-image:url('${slide.image}')">
      <div class="overlay"></div>
      <div class="content">
        <h2>${slide.title}</h2>
        <p>${slide.subtitle}</p>
        <div class="dots">
          ${data.onboarding
            .map((_, i) => `<span class="dot ${i === state.onboardingStep ? 'active' : ''}"></span>`)
            .join('')}
        </div>
        <button id="onboarding-next" class="btn">${state.onboardingStep === data.onboarding.length - 1 ? 'Enter app' : 'Next'}</button>
      </div>
    </section>
  `;

  document.getElementById('onboarding-next').addEventListener('click', () => {
    if (state.onboardingStep < data.onboarding.length - 1) {
      state.onboardingStep += 1;
      render();
    } else {
      state.screen = 'app';
      render();
    }
  });
}

function renderMainApp() {
  app.innerHTML = `
    <section class="shell">
      <header class="topbar">
        <h1>Yozily</h1>
        <button id="open-story" class="ghost">Stories</button>
      </header>
      <main class="panel">${renderPanel()}</main>
      <nav class="tabbar">
        ${tabBtn('home', 'Home')}
        ${tabBtn('chat', 'Chat')}
        ${tabBtn('search', 'Search')}
        ${tabBtn('profile', 'Profile')}
      </nav>
    </section>
    ${renderStoryModal()}
  `;

  wireEvents();
}

function tabBtn(id, label) {
  return `<button data-tab="${id}" class="tab ${state.tab === id ? 'active' : ''}">${label}</button>`;
}

function renderPanel() {
  if (state.tab === 'home') return renderHome();
  if (state.tab === 'chat') return state.activeChat ? renderThread() : renderChatList();
  if (state.tab === 'search') return renderSearch();
  return renderProfile();
}

function renderHome() {
  const posts = data.posts
    .map(
      (post) => `
    <article class="post">
      <div class="row between">
        <div>
          <h3>${post.user}</h3>
          <small>${post.time}</small>
        </div>
        <button data-save="${post.id}" class="icon">${post.saved ? '🔖' : '📑'}</button>
      </div>
      <img src="${post.image}" alt="${post.user}" />
      <p>${post.caption}</p>
      <div class="row gap">
        <button data-like="${post.id}" class="icon">${post.liked ? '❤️' : '🤍'} ${post.likes}</button>
        <span>💬 ${post.comments}</span>
      </div>
    </article>
  `,
    )
    .join('');

  const stories = data.stories.map((s) => `<button data-story="${s.id}" class="story-chip">${s.name}</button>`).join('');

  return `
    <div class="stories-row">${stories}</div>
    <div class="feed">${posts}</div>
  `;
}

function renderChatList() {
  return `
    <div class="chat-list">
      ${data.chats
        .map(
          (chat) => `
          <button data-chat="${chat.id}" class="chat-item">
            <div>
              <strong>${chat.name}</strong>
              <p>${chat.last}</p>
            </div>
            <div class="chat-meta">
              ${chat.online ? '<span class="online-dot"></span>' : ''}
              ${chat.unread ? `<span class="badge">${chat.unread}</span>` : ''}
            </div>
          </button>
        `,
        )
        .join('')}
    </div>
  `;
}

function renderThread() {
  const chat = data.chats.find((c) => c.id === state.activeChat);
  return `
    <div class="thread">
      <div class="row between thread-head">
        <button id="back-to-chats" class="ghost">← Back</button>
        <strong>${chat.name}</strong>
        <span></span>
      </div>
      <div class="messages">
        ${state.thread
          .map(
            (m) => `<div class="bubble ${m.me ? 'me' : ''}"><p>${m.text}</p><small>${m.time}</small></div>`,
          )
          .join('')}
      </div>
      <form id="send-form" class="compose">
        <input id="message-input" placeholder="Type a message" required />
        <button class="btn small">Send</button>
      </form>
    </div>
  `;
}

function renderSearch() {
  return `
    <div class="search-view">
      <input placeholder="Search people or hashtags" />
      <div class="grid">
        ${data.posts
          .concat(data.posts)
          .map((post) => `<img src="${post.image}" alt="grid"/>`)
          .join('')}
      </div>
    </div>
  `;
}

function renderProfile() {
  return `
    <div class="profile">
      <h2>@yozily_user</h2>
      <p>Travel • Food • Lifestyle</p>
      <div class="stats">
        <div><strong>148</strong><span>Posts</span></div>
        <div><strong>12.4k</strong><span>Followers</span></div>
        <div><strong>342</strong><span>Following</span></div>
      </div>
      <button class="btn">Edit Profile</button>
    </div>
  `;
}

function renderStoryModal() {
  if (!state.activeStory) return '';
  const story = data.stories.find((s) => s.id === state.activeStory);
  return `
    <div class="modal" id="story-modal">
      <div class="story-card" style="background-image:url('${story.image}')">
        <div class="overlay"></div>
        <div class="story-top">
          <strong>${story.name}</strong>
          <button id="close-story" class="ghost light">✕</button>
        </div>
      </div>
    </div>
  `;
}

function wireEvents() {
  document.querySelectorAll('[data-tab]').forEach((el) => {
    el.addEventListener('click', () => {
      state.tab = el.dataset.tab;
      if (state.tab !== 'chat') state.activeChat = null;
      render();
    });
  });

  document.querySelectorAll('[data-like]').forEach((el) => {
    el.addEventListener('click', () => {
      const id = Number(el.dataset.like);
      const post = data.posts.find((p) => p.id === id);
      post.liked = !post.liked;
      post.likes += post.liked ? 1 : -1;
      render();
    });
  });

  document.querySelectorAll('[data-save]').forEach((el) => {
    el.addEventListener('click', () => {
      const id = Number(el.dataset.save);
      const post = data.posts.find((p) => p.id === id);
      post.saved = !post.saved;
      render();
    });
  });

  document.querySelectorAll('[data-chat]').forEach((el) => {
    el.addEventListener('click', () => {
      state.activeChat = Number(el.dataset.chat);
      render();
    });
  });

  document.querySelectorAll('[data-story]').forEach((el) => {
    el.addEventListener('click', () => {
      state.activeStory = Number(el.dataset.story);
      render();
    });
  });

  const openStory = document.getElementById('open-story');
  if (openStory) {
    openStory.addEventListener('click', () => {
      state.activeStory = data.stories[0].id;
      render();
    });
  }

  const closeStory = document.getElementById('close-story');
  if (closeStory) {
    closeStory.addEventListener('click', () => {
      state.activeStory = null;
      render();
    });
  }

  const back = document.getElementById('back-to-chats');
  if (back) {
    back.addEventListener('click', () => {
      state.activeChat = null;
      render();
    });
  }

  const sendForm = document.getElementById('send-form');
  if (sendForm) {
    sendForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('message-input');
      if (!input.value.trim()) return;
      const now = new Date();
      const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      state.thread.push({ me: true, text: input.value.trim(), time });
      input.value = '';
      render();
    });
  }
}

render();

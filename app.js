const postInput = document.getElementById("post-input");
const charCount = document.getElementById("char-count");
const postButton = document.getElementById("post-button");
const feed = document.getElementById("feed");

const renderPost = (content) => {
  const post = document.createElement("article");
  post.className = "post";
  post.innerHTML = `
    <div class="avatar">AJ</div>
    <div class="post-content">
      <div class="post-header">
        <span class="name">Alex Johnson</span>
        <span class="handle">@alexj</span>
        <span class="time">· just now</span>
      </div>
      <p>${content}</p>
      <div class="post-actions">
        <button>💬 0</button>
        <button>🔁 0</button>
        <button>❤️ 0</button>
        <button>↗️</button>
      </div>
    </div>
  `;
  feed.prepend(post);
};

postInput.addEventListener("input", (event) => {
  const length = event.target.value.length;
  charCount.textContent = length;
  postButton.disabled = length === 0;
});

postButton.addEventListener("click", () => {
  const content = postInput.value.trim();
  if (!content) {
    return;
  }
  renderPost(content);
  postInput.value = "";
  charCount.textContent = "0";
  postButton.disabled = true;
});

postButton.disabled = true;

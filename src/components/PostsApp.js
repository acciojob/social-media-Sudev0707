import React, { useEffect, useMemo, useState } from "react";

function initialSeed() {
  const users = [
    { id: "u1", name: "Uriah Pagac" },
    { id: "u2", name: "Lauren Bednar" },
    { id: "u3", name: "Magnus Gislason" },
  ];

  const posts = [
    {
      id: "p1",
      title: "Draped neatly on a hanger, the cranberries could be said to resemble reserved hippopotamus;",
      content: "They were lost without the harmonious rabbit that composed their kangaroo. Shouting with happiness,",
      authorId: "u3",
      time: "about 9 hours ago",
      reactions: { love: 0, fire: 0, clap: 0, wow: 0, ghost: 0 },
    },
    {
      id: "p2",
      title: "Waking to the buzz of the alarm clock, their chimpanzee was, in this moment, a witty snail?",
      content: "He was disappointed when he found the monkey was no longer around.",
      authorId: "u1",
      time: "about 13 hours ago",
      reactions: { love: 0, fire: 0, clap: 0, wow: 0, ghost: 0 },
    },
    {
      id: "p3",
      title: "A calm hippopotamus is a bee of the mind.",
      content: "A cranberry of the seal is assumed to be a honest strawberry!",
      authorId: "u1",
      time: "about 14 hours ago",
      reactions: { love: 0, fire: 0, clap: 0, wow: 0, ghost: 0 },
    },
  ];

  const notificationsSeed = [
    { id: "n1", author: "Uriah Pagac", text: "says hi!", time: "less than a minute ago" },
    { id: "n2", author: "Magnus Gislason", text: "is glad we're friends", time: "1 minute ago" },
    { id: "n3", author: "Magnus Gislason", text: "sent you a gift", time: "10 minutes ago" },
    { id: "n4", author: "Lauren Bednar", text: "is glad we're friends", time: "10 minutes ago" },
  ];

  return { users, posts, notificationsSeed };
}

function usePathname() {
  const [path, setPath] = useState(() => window.location.pathname);
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  return path;
}

function navigateTo(path) {
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

function nextTimeLabel() {
  return "less than a minute ago";
}

function AppLayout({ children }) {
  return <div className="App">{children}</div>;
}

function TopNav({ onRefreshNotifications }) {
  return (
    <header className="topHeader">
      <h1>GenZ</h1>
      <div className="headerActions">
        <nav className="topNav">
          <a href="/">Posts</a>
          <a href="/users">Users</a>
          <a href="/notifications">Notifications</a>
        </nav>
        <button className="button refreshButton" onClick={onRefreshNotifications}>
          Refresh Notifications
        </button>
      </div>
    </header>
  );
}

function ReactionButtons({ post, onReact }) {
  return (
    <div className="reactions">
      <button onClick={() => onReact(post.id, "love")}>👍 {post.reactions.love}</button>
      <button onClick={() => onReact(post.id, "fire")}>🎉 {post.reactions.fire}</button>
      <button onClick={() => onReact(post.id, "clap")}>❤️ {post.reactions.clap}</button>
      <button onClick={() => onReact(post.id, "wow")}>🚀 {post.reactions.wow}</button>
      <button onClick={() => onReact(post.id, "ghost")}>👀 {post.reactions.ghost}</button>
    </div>
  );
}

function PostCard({ post, users, onReact, onNavigateToPost }) {
  const authorName = users.find((u) => u.id === post.authorId)?.name ?? "Unknown";
  return (
    <article className="post">
      <h3>{post.title}</h3>
      <p className="postMeta">
        by {authorName} <em>{post.time}</em>
      </p>
      <p>{post.content}</p>
      <ReactionButtons post={post} onReact={onReact} />
      <button className="button postActionButton" onClick={() => onNavigateToPost(post.id)}>
        View Post
      </button>
    </article>
  );
}

function LandingPage({ users, posts, onCreatePost, onReact, onNavigateToPost, onRefreshNotifications }) {
  const [title, setTitle] = useState("");
  const [authorId, setAuthorId] = useState(users[0]?.id ?? "");
  const [content, setContent] = useState("");
  const canSave = Boolean(title.trim() && authorId && content.trim());

  useEffect(() => {
    if (users.length > 0) setAuthorId(users[0].id);
  }, [users]);

  return (
    <AppLayout>
      <TopNav onRefreshNotifications={onRefreshNotifications} />

      <section className="contentSection">
        <h2>Add a New Post</h2>
        <section className="createPost">
          <label htmlFor="postTitle">Post Title:</label>
          <input
            id="postTitle"
            placeholder="What's on your mind?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <label htmlFor="postAuthor">Author:</label>
          <select id="postAuthor" value={authorId} onChange={(e) => setAuthorId(e.target.value)}>
            {users.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name}
              </option>
            ))}
          </select>

          <label htmlFor="postContent">Content:</label>
          <textarea
            id="postContent"
            placeholder="Test Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          <button
            className="button savePostButton"
            disabled={!canSave}
            onClick={() => {
              onCreatePost({ title, authorId, content });
              setTitle("");
              setContent("");
            }}
          >
            Save Post
          </button>
        </section>

        <section className="posts-list">
          <h2>Posts</h2>
          {posts.map((p) => (
            <PostCard key={p.id} post={p} users={users} onReact={onReact} onNavigateToPost={onNavigateToPost} />
          ))}
        </section>
      </section>
    </AppLayout>
  );
}

function UsersPage({ users, posts, selectedUserId, onSelectUser, onRefreshNotifications }) {
  const selectedUserName = users.find((u) => u.id === selectedUserId)?.name ?? "Users";

  return (
    <AppLayout>
      <TopNav onRefreshNotifications={onRefreshNotifications} />
      <section className="contentSection">
        <section className="users">
          <h2>{selectedUserName}</h2>
          <ul>
            {users.map((u) => (
              <li key={u.id}>
                <button className="textLinkButton" onClick={() => onSelectUser(u.id)}>
                  {u.name}
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className="userPosts">
          {posts
            .filter((p) => p.authorId === selectedUserId)
            .map((p) => (
              <div className="post" key={p.id}>
                <h3>{p.title}</h3>
              </div>
            ))}
        </section>
      </section>
    </AppLayout>
  );
}

function NotificationsPage({ notifications, onRefresh }) {
  return (
    <AppLayout>
      <TopNav onRefreshNotifications={onRefresh} />
      <section className="contentSection">
        <section className="notifications">
          <h2>Notifications</h2>
          <button className="button" onClick={onRefresh}>
            Refresh Notifications
          </button>

          <section className="notificationsList">
            {notifications.length > 0 ? (
              <div>
                {notifications.map((n) => (
                  <div className="notificationCard" key={n.id}>
                    <strong>{n.author}</strong> {n.text}
                    <br />
                    <em>{n.time}</em>
                  </div>
                ))}
              </div>
            ) : null}
          </section>
        </section>
      </section>
    </AppLayout>
  );
}

function PostDetailsPage({ post, users, onReact, onUpdatePost, onRefreshNotifications }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(post?.title ?? "");
  const [content, setContent] = useState(post?.content ?? "");
  const authorName = users.find((u) => u.id === post?.authorId)?.name ?? "Unknown";

  useEffect(() => {
    setIsEditing(false);
    setTitle(post?.title ?? "");
    setContent(post?.content ?? "");
  }, [post?.id]);

  if (!post) return null;

  return (
    <AppLayout>
      <TopNav onRefreshNotifications={onRefreshNotifications} />
      <section className="contentSection">
        <section className="post">
          {!isEditing ? (
            <>
              <h2>{post.title}</h2>
              <p className="postMeta">
                by {authorName} <em>{post.time}</em>
              </p>
              <p>{post.content}</p>
              <ReactionButtons post={post} onReact={onReact} />
              <button className="button postActionButton" onClick={() => setIsEditing(true)}>
                Edit Post
              </button>
            </>
          ) : (
            <>
              <h2>Edit Post</h2>
              <div className="createPost">
                <label htmlFor="postTitle">Post Title:</label>
                <input id="postTitle" value={title} onChange={(e) => setTitle(e.target.value)} />

                <label htmlFor="postContent">Content:</label>
                <textarea id="postContent" value={content} onChange={(e) => setContent(e.target.value)} />

                <button
                  className="button"
                  onClick={() => {
                    onUpdatePost(post.id, { title, content });
                    setIsEditing(false);
                  }}
                >
                  Save Post
                </button>
              </div>
            </>
          )}
        </section>
      </section>
    </AppLayout>
  );
}

export default function PostsApp() {
  const { users: usersSeed, posts: postsSeed, notificationsSeed } = useMemo(() => initialSeed(), []);
  const [users] = useState(usersSeed);
  const [posts, setPosts] = useState(postsSeed);
  const [selectedUserId, setSelectedUserId] = useState(usersSeed[0]?.id ?? "u1");
  const [notifications, setNotifications] = useState([]);
  const pathname = usePathname();

  useEffect(() => {
    const handler = (e) => {
      const target = e.target.closest("a");
      if (!target) return;
      const href = target.getAttribute("href");
      if (!href) return;
      if (href.startsWith("/")) {
        e.preventDefault();
        navigateTo(href);
      }
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  const onCreatePost = ({ title, authorId, content }) => {
    const newPost = {
      id: `p${Date.now()}`,
      title: title || "Untitled",
      authorId,
      content: content || "",
      time: nextTimeLabel(),
      reactions: { love: 0, fire: 0, clap: 0, wow: 0, ghost: 0 },
    };
    const authorName = users.find((u) => u.id === authorId)?.name ?? "Unknown";
    setPosts((prev) => [newPost, ...prev]);
    setNotifications((prev) => [{ id: `n_${Date.now()}`, author: authorName, text: "added a post", time: nextTimeLabel() }, ...prev]);
  };

  const onReact = (postId, key) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== postId) return p;
        if (key === "ghost") return { ...p, reactions: { ...p.reactions, ghost: 0 } };
        return { ...p, reactions: { ...p.reactions, [key]: p.reactions[key] + 1 } };
      })
    );
  };

  const onUpdatePost = (postId, { title, content }) => {
    setPosts((prev) => prev.map((p) => (p.id === postId ? { ...p, title, content } : p)));
    setNotifications((prev) => [{ id: `n_${Date.now()}`, author: "System", text: "post edited", time: nextTimeLabel() }, ...prev]);
  };

  const onRefreshNotifications = () => setNotifications(notificationsSeed.map((s) => ({ ...s })));

  if (pathname.startsWith("/posts/")) {
    const id = pathname.replace("/posts/", "");
    const post = posts.find((p) => p.id === id);
    return (
      <PostDetailsPage
        post={post}
        users={users}
        onReact={onReact}
        onUpdatePost={onUpdatePost}
        onRefreshNotifications={onRefreshNotifications}
      />
    );
  }

  if (pathname === "/users") {
    return (
      <UsersPage
        users={users}
        posts={posts}
        selectedUserId={selectedUserId}
        onSelectUser={setSelectedUserId}
        onRefreshNotifications={onRefreshNotifications}
      />
    );
  }

  if (pathname === "/notifications") {
    return <NotificationsPage notifications={notifications} onRefresh={onRefreshNotifications} />;
  }

  return (
    <LandingPage
      users={users}
      posts={posts}
      onCreatePost={onCreatePost}
      onReact={onReact}
      onNavigateToPost={(id) => navigateTo(`/posts/${id}`)}
      onRefreshNotifications={onRefreshNotifications}
    />
  );
}

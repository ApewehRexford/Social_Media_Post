import React, { useState, useEffect, useRef } from 'react';
import PostForm from './components/PostForm';
import PostList from './components/PostList';
import styles from './App.module.css'; // ✅ Import CSS Module

function App() {
  const [posts, setPosts] = useState([]);
  const [editingPost, setEditingPost] = useState(null);

  // Theme state and toggle
  const [theme, setTheme] = useState('light');
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  useEffect(() => {
    fetch('http://127.0.0.1:5000/posts')
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch((err) => console.error('Error fetching posts:', err));
  }, []);

  const handleAdd = (newPost) => {
    setPosts([...posts, newPost]);
  };

  const handleUpdate = (updatedPost) => {
    setPosts(
      posts.map((post) =>
        post.id === updatedPost.id ? updatedPost : post
      )
    );
    setEditingPost(null);
  };

  const handleDelete = (id) => {
    setPosts(posts.filter((post) => post.id !== id));
  };

  const handleEdit = (post) => {
    setEditingPost(post);
  };

  // Scroll animation logic
  const headerRef = useRef();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (headerRef.current) {
      observer.observe(headerRef.current);
    }

    return () => {
      if (headerRef.current) {
        observer.unobserve(headerRef.current);
      }
    };
  }, []);

  return (
    <div className={`${styles.app} ${theme === 'light' ? styles.light : styles.dark}`}>
      <button className={styles.themeToggle} onClick={toggleTheme}>
        Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
      </button>

      <h1
        ref={headerRef}
        className={`${styles.header} ${styles.scrollFade} ${isVisible ? styles.visible : ''}`}
      >
        POST ENtity
      </h1>

      <PostForm
        onAdd={handleAdd}
        onUpdate={handleUpdate}
        editingPost={editingPost}
      />
      <PostList
        posts={posts}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;

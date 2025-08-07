import React, { useState, useEffect } from 'react';
import PostForm from './components/PostForm';
import PostList from './components/PostList';
import './App.css';

function App() {
  const [posts, setPosts] = useState([]);
  const [editingPost, setEditingPost] = useState(null);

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

  return (
    <div className="app">
      <h1>Post CRUD App</h1>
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

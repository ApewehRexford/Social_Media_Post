import React, { useState, useEffect } from 'react';

function PostForm({ onAdd, onUpdate, editingPost }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    if (editingPost) {
      setTitle(editingPost.title);
      setContent(editingPost.content);
    } else {
      setTitle('');
      setContent('');
    }
  }, [editingPost]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const postData = { title, content };

    if (editingPost) {
      fetch(`http://127.0.0.1:5000/posts/${editingPost.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(postData),
      })
        .then((res) => res.json())
        .then((data) => {
          onUpdate(data);
          setTitle('');
          setContent('');
        });
    } else {
      fetch('http://127.0.0.1:5000/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(postData),
      })
        .then((res) => res.json())
        .then((data) => {
          onAdd(data);
          setTitle('');
          setContent('');
        });
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Post title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <textarea
        placeholder="Post content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
      ></textarea>
      <button type="submit">{editingPost ? 'Update' : 'Create'} Post</button>
    </form>
  );
}

export default PostForm;

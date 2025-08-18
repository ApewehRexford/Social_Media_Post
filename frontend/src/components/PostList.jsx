import React from 'react';
import styles from './PostList.module.css';

function PostList({ posts, onEdit, onDelete }) {
  return (
    <div className={styles.postList}>
      {posts.map((post) => (
        <div key={post.id} className={styles.postCard}>
          <div className={styles.postContent}>
            <h3>{post.title}</h3>
            <p>{post.content}</p>
          </div>
          <div className={styles.actions}>
            <button onClick={() => onEdit(post)} className={styles.editBtn}>
              Edit
            </button>
            <button onClick={() => onDelete(post.id)} className={styles.deleteBtn}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default PostList;

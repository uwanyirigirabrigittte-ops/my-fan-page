"use client";
import React, { useState } from "react";
export default function FeedbackPage() {
  
  const [comments, setComments] = useState([
    { id: 1, user: "Samantha", text: " Loving the vibe so far!", date: "2 hours ago" },
    { id: 2, user: "Jova", text: "The Cosmic Orb backdrop looks incredible on my ultrawide monitor.", date: "3 hours ago" }
  ]);
  const [newComment, setNewComment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    
    setComments([
      { id: Date.now(), user: "Anonymous Maker", text: newComment, date: "Just now" },
      ...comments
    ]);
    setNewComment("");
  };

  return (
    <div style={{ maxWidth: "700px", margin: "4rem auto", padding: "0 1.5rem" }}>
      <h1 style={{ color: "#000000", fontSize: "2rem", marginBottom: "0.5rem" }}>Community Board</h1>
      <p style={{ color: "#000000", marginBottom: "2rem" }}>Leave your thoughts, requests, or wallpaper suggestions below!</p>

      
      <form onSubmit={handleSubmit} style={{ marginBottom: "3rem" }}>
        <textarea
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Share your feedback or wallpaper requests..."
          rows="4"
          style={{
            width: "100%", padding: "1rem", borderRadius: "12px",
            background: "#ffffff", border: "1px solid rgba(255,255,255,0.1)",
            color: "#000000", outline: "none", fontSize: "1rem", resize: "none"
          }}
        />
        <button type="submit" style={{
          marginTop: "0.75rem", background: "#ffffff", color: "#1B0B00",
          fontWeight: "bold", border: "none", padding: "0.75rem 1.5rem",
          borderRadius: "8px", cursor: "pointer", transition: "0.2s"
        }}>
          Post Comment
        </button>
      </form>

 
      <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" ,}}>
        {comments.map((comment) => (
          <div key={comment.id} style={{
            background: "rgba(27, 11, 0, 0.6)", backdropFilter: "blur(8px)",
            padding: "1.5rem", borderRadius: "16px", border: "1px solid rgba(255,255,255,0.05)"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
              <span style={{ color: "#F2990A", fontWeight: "bold" }}>@{comment.user}</span>
              <span style={{ color: "#888", fontSize: "0.85rem" }}>{comment.date}</span>
            </div>
            <p style={{ color: "#E0E0E0", margin: 0, lineHeight: "1.4" }}>{comment.text}</p>
          </div>
        ))}

      </div>
        <div style={{ 
        textAlign: "center", 
        marginTop: "3rem", 
        fontSize: "0.85rem", 
        color: "#000000" 
      }}>
        <p>&copy; {new Date().getFullYear()} WallDrops. All rights reserved.</p>
      </div>

    </div>
    
  );
  
}

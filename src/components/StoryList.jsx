import React, { useEffect, useState } from "react";
import { getAllStories, deleteStory } from "../services/storyService";

export default function StoryList() {
  const [stories, setStories] = useState([]);

  const loadStories = async () => {
    const response = await getAllStories();
    setStories(response.data);
  };

  useEffect(() => {
    loadStories();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      await deleteStory(id);
      loadStories();
    }
  };

  const styles = {
    container: {
      width: "85%",
      margin: "50px auto",
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
      gap: "20px",
    },
    card: {
      background: "#fff",
      padding: "20px",
      borderRadius: "15px",
      boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
      transition: "transform 0.3s, box-shadow 0.3s",
    },
    cardHover: {
      transform: "translateY(-5px)",
      boxShadow: "0 12px 25px rgba(0,0,0,0.15)",
    },
    image: {
      width: "100%",
      height: "150px",
      objectFit: "cover",
      borderRadius: "10px",
      marginBottom: "15px",
    },
    deleteButton: {
      padding: "8px 16px",
      backgroundColor: "#DC3545",
      color: "#fff",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
      transition: "background 0.3s",
    },
    title: {
      textAlign: "center",
      marginBottom: "30px",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      color: "#333",
    },
  };

  return (
    <div style={{ width: "90%", margin: "auto" }}>
      <h2 style={styles.title}>Story List</h2>
      <div style={styles.container}>
        {stories.map((story) => (
          <div
            key={story.id}
            style={styles.card}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 12px 25px rgba(0,0,0,0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.1)";
            }}
          >
            <h3>{story.title}</h3>
            {story.imageUrl && (
              <img src={story.imageUrl} alt="" style={styles.image} />
            )}
            <p>{story.description}</p>
            <small>Category: {story.category}</small>
            <br />
            <br />
            <button
              style={styles.deleteButton}
              onMouseEnter={(e) => (e.target.style.background = "#a71d2a")}
              onMouseLeave={(e) => (e.target.style.background = "#DC3545")}
              onClick={() => handleDelete(story.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

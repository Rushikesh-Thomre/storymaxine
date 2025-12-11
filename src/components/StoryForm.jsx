import React, { useState } from "react";
import { createStory } from "../services/storyService";

export default function StoryForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [category, setCategory] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const storyData = { title, description, imageUrl, category };

    try {
      await createStory(storyData);
      alert("Story Created Successfully!");
      setTitle("");
      setDescription("");
      setImageUrl("");
      setCategory("");
    } catch (err) {
      console.error(err);
      alert("Error creating story");
    }
  };

  const styles = {
    container: {
      width: "400px",
      margin: "50px auto",
      padding: "30px",
      borderRadius: "15px",
      background: "#f9f9f9",
      boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
      transition: "all 0.3s ease",
    },
    input: {
      width: "100%",
      padding: "12px",
      marginBottom: "20px",
      borderRadius: "8px",
      border: "1px solid #ccc",
      fontSize: "16px",
      outline: "none",
      transition: "0.3s",
    },
    textarea: {
      width: "100%",
      padding: "12px",
      marginBottom: "20px",
      borderRadius: "8px",
      border: "1px solid #ccc",
      fontSize: "16px",
      outline: "none",
      resize: "vertical",
      transition: "0.3s",
    },
    button: {
      width: "100%",
      padding: "12px",
      border: "none",
      borderRadius: "8px",
      fontSize: "16px",
      background: "#007BFF",
      color: "#fff",
      cursor: "pointer",
      transition: "all 0.3s ease",
    },
    title: {
      textAlign: "center",
      marginBottom: "25px",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      color: "#333",
    },
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Add New Story</h2>
      <form onSubmit={handleSubmit}>
        <input
          style={styles.input}
          type="text"
          placeholder="Story Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          onFocus={(e) => (e.target.style.borderColor = "#007BFF")}
          onBlur={(e) => (e.target.style.borderColor = "#ccc")}
        />
        <textarea
          style={styles.textarea}
          placeholder="Story Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          onFocus={(e) => (e.target.style.borderColor = "#007BFF")}
          onBlur={(e) => (e.target.style.borderColor = "#ccc")}
        />
        <input
          style={styles.input}
          type="text"
          placeholder="Image URL"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          required
          onFocus={(e) => (e.target.style.borderColor = "#007BFF")}
          onBlur={(e) => (e.target.style.borderColor = "#ccc")}
        />
        <input
          style={styles.input}
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          onFocus={(e) => (e.target.style.borderColor = "#007BFF")}
          onBlur={(e) => (e.target.style.borderColor = "#ccc")}
        />
        <button
          style={styles.button}
          type="submit"
          onMouseEnter={(e) => (e.target.style.background = "#0056b3")}
          onMouseLeave={(e) => (e.target.style.background = "#007BFF")}
        >
          Create Story
        </button>
      </form>
    </div>
  );
}

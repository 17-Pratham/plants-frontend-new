import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./BlogSection.css";

function BlogSection({ limit, category = "" }) {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let url = "http://https://plants-backend-zis5.onrender.com/api/blogs/";

    if (category && category !== "") {
      url = `http://https://plants-backend-zis5.onrender.com/api/blogs/?category=${category}`;
    }

    axios
      .get(url)
      .then((res) => {
        setBlogs(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log("Blog API Error:", err);
        setLoading(false);
      });
  }, [category]);

  // 🔥 LOADING STATE
  if (loading) {
    return (
      <section className="blog-section">
        <div className="blog-header">
          <h2>Blogs</h2>
          <p>Loading blogs...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="blog-section">
      {/* 🔥 HEADER */}
      <div className="blog-header">
        <h2>Blogs</h2>
        <p>
          Explore expert gardening tips, plant care guides, and inspiration to
          grow your green paradise.
        </p>
      </div>

      {/* 🔥 BLOG GRID */}
      <div className="blog-container">
        {blogs.length > 0 ? (
          blogs
            .slice(0, limit ? limit : blogs.length)
            .map((blog) => (
              <Link
                to={`/blogs/${blog.slug}`}
                key={blog.id}
                className="blog-card"
              >
                {/* IMAGE */}
                <img
                  src={
                    blog.image
                      ? `http://https://plants-backend-zis5.onrender.com${blog.image}`
                      : "/images/fallback.jpg"
                  }
                  alt={blog.title}
                />

                {/* CONTENT */}
                <div className="blog-content">
                  {/* CATEGORY */}
                  {blog.category && (
                    <span className="blog-tag">{blog.category}</span>
                  )}

                  {/* TITLE */}
                  <h3>{blog.title}</h3>

                  {/* DESCRIPTION */}
                  <p>{blog.short_description}</p>

                  {/* READ MORE */}
                  <div className="blog-read">
                    <span className="blog-read-line"></span>
                    <span className="blog-read-text">Read More</span>
                    <span className="blog-read-arrow">→</span>
                  </div>
                </div>
              </Link>
            ))
        ) : (
          <p style={{ textAlign: "center" }}>No blogs available</p>
        )}
      </div>

      {/* 🔥 VIEW ALL BUTTON (ONLY HOME PAGE) */}
      {limit && blogs.length > limit && (
        <div className="blog-view-all">
          <Link to="/blogs" className="view-all-btn">
            View All Blogs →
          </Link>
        </div>
      )}
    </section>
  );
}

export default BlogSection;
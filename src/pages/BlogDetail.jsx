import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";
import "./BlogDetail.css";
import { useLocation } from "react-router-dom";

function BlogDetail() {
  const { slug } = useParams();

  const [blog, setBlog] = useState(null);
  const [relatedBlogs, setRelatedBlogs] = useState([]);
  const categories = [
    { key: "indoor", label: "Indoor Plants" },
    { key: "outdoor", label: "Outdoor Plants" },
    { key: "care", label: "Plant Care" },
    { key: "tips", label: "Gardening Tips" },
    { key: "services", label: "Garden Services" },
  ];
  const filteredCategories = blog
    ? categories.filter((cat) => cat.key !== blog.category)
    : [];
  const location = useLocation();

  const queryParams = new URLSearchParams(location.search);
  const categoryFromURL = queryParams.get("category");

  useEffect(() => {
    const fetchBlogAndRelated = async () => {
      try {
        // 🔥 1. BLOG DETAIL
        const blogRes = await axios.get(
          `http://https://plants-backend-zis5.onrender.com/api/blogs/${slug}/`,
        );

        const blogData = blogRes.data;
        setBlog(blogData);

        // 🔥 2. RELATED BLOGS
        if (blogData.category) {
          const relatedRes = await axios.get(
            `http://https://plants-backend-zis5.onrender.com/api/blogs/?category=${blogData.category}`,
          );

          const filtered = relatedRes.data.filter(
            (item) => item.slug !== blogData.slug,
          );

          setRelatedBlogs(filtered.slice(0, 3));
        }
      } catch (err) {
        console.log("Blog Detail Error:", err);
      }
    };

    fetchBlogAndRelated();
  }, [slug]);

  // 🔥 LOADING
  if (!blog) {
    return (
      <div className="bd-loading">
        <p>Loading blog...</p>
      </div>
    );
  }

  return (
    <div className="bd-wrapper">
      {/* 🔥 BREADCRUMB */}
      <div className="bd-breadcrumb">
        <Link to="/">Home</Link> / <Link to="/blogs">Blogs</Link> /{" "}
        <span>{blog.title}</span>
      </div>

      {/* 🔥 HERO SECTION (UNCHANGED) */}
      <div className="bd-hero-section">
        <div className="bd-hero-image">
          <img src={`http://https://plants-backend-zis5.onrender.com${blog.image}`} alt={blog.title} />
        </div>

        <div className="bd-hero-content">
          {blog.category && (
            <span className="bd-hero-category">{blog.category}</span>
          )}

          <h1 className="bd-hero-title">{blog.title}</h1>

          <p className="bd-hero-date">
            Last Update :{" "}
            {new Date(blog.created_at).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </p>
        </div>
      </div>

      {/* 🔥 NEW MAIN LAYOUT */}
      <div className="bd-main-layout">
        {/* SIDEBAR */}
        <aside className="bd-sidebar">
          <div className="bd-sidebar-box">
            <h3>Browse Other Topics</h3>

            <ul>
              {filteredCategories.map((cat) => (
                <li key={cat.key}>
                  <Link to={`/blogs?category=${cat.key}`}>{cat.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* CONTENT */}
        <div className="bd-content-area">
          <div className="bd-content">
            {blog.content.split("\n").map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </div>

      {/* 🔥 RELATED BLOGS */}
      {relatedBlogs.length > 0 && (
        <div className="bd-related-section">
          <h2>Explore More Blogs</h2>

          <div className="bd-related-grid">
            {relatedBlogs.map((item) => (
              <Link
                to={`/blogs/${item.slug}`}
                key={item.id}
                className="bd-related-card"
              >
                <img
                  src={`http://https://plants-backend-zis5.onrender.com${item.image}`}
                  alt={item.title}
                />

                <div className="bd-related-content">
                  <h4>{item.title}</h4>
                  <p>{item.short_description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default BlogDetail;

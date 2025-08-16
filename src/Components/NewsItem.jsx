/* NewsItem.jsx */
import React from "react";

const NewsItem = ({ title, description, src, url }) => {
  return (
    <div className="fade-in">
      <div
        className="card bg-white text-dark m-3"
        style={{ width: "22rem", overflow: "hidden" }}>
        <img
          src={src || "https://via.placeholder.com/360x200"}
          className="card-img-top"
          alt="news"
          style={{ height: "200px", objectFit: "cover" }}
        />
        <div className="card-body">
          <h5 className="card-title fw-semibold">{title}</h5>
          <p className="card-text text-muted">
            {description ? description.slice(0, 100) + "..." : "Stay tuned for updates."}
          </p>
          <a href={url} target="_blank" className="btn btn-dark w-100">
            Read More →
          </a>
        </div>
      </div>
    </div>
  );
};

export default NewsItem;

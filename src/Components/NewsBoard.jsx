/* NewsBoard.jsx */
import React, { useEffect, useState } from "react";
import NewsItem from "./NewsItem";

const NewsBoard = ({ category }) => {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    let url = `https://newsapi.org/v2/top-headlines?country=us&category=${
      category || "general"
    }&apiKey=${import.meta.env.VITE_API_KEY}`;
    fetch(url)
      .then((response) => response.json())
      .then((data) => setArticles(data.articles));
  }, [category]);

  return (
    <div className="container my-4">
      <h2 className="text-center fw-bold mb-4 fade-in">
        Latest <span className="badge bg-danger">News</span>
      </h2>
  <div className="d-flex flex-wrap justify-content-center">
    {articles && articles.length > 0 ? (
    articles.map((news, index) => (
      <NewsItem
        key={index}
        title={news.title}
        description={news.description}
        src={news.urlToImage}
        url={news.url}
      />
    ))
  ) : (
    <p>No news available</p>
  )}
</div>

    </div>
  );
};

export default NewsBoard;

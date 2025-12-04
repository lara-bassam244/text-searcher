import "./App.css";
import React from "react";
import { articles } from "./article.js";
import { useState } from "react";

function App() {

    const [query, setQuery] = useState("");

    const handleChange = (e) => {
        setQuery(e.target.value);
    }
    const filteredArticles = articles.filter((article) => {
        if (!query.trim())
            return true;
        const q = query.toLowerCase();
        return (
            article.title.toLowerCase().includes(q) ||
            article.text.toLowerCase().includes(q)
        );
    });
    const highlightText = (text, query) => {
        if (!query.trim())
            return text;

        const q = query.toLowerCase();
        const lowerText = text.toLowerCase();

        let parts = [];
        let start = 0;

        while (true) {
            const index = lowerText.indexOf(q, start);
            if (index === -1) {
                parts.push(text.slice(start));
                break;
            }
            if (index > start) {
                parts.push(text.slice(start, index));
            }
            parts.push(
                <mark key={index}>{text.slice(index, index + q.length)}</mark>
            );
            start = index + q.length;
        }
        return parts;
    };
    return (
        <div className="page-container">
            <h1>Search</h1>

            <input
                type="text"
                placeholder="Search articles..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
            <p className="count">
                <span>{filteredArticles.length} posts </span>were found.
            </p>
            <div className="content">
                {filteredArticles.map((article) => (
                    <article key={article.id} className="article-card">
                        <h3>{highlightText(article.title, query)}</h3>
                        <span>{article.date}</span>
                        <p>{highlightText(article.text, query)}</p>
                    </article>
                ))};
            </div>

        </div>
    )

}


export default App;


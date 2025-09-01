import React from "react";

function Statistics() {
  const urls = [
    {
      shortcode: "abc12",
      original: "https://google.com",
      clicks: 5,
      createdAt: "2025-09-01 10:00",
      expiresAt: "2025-09-01 10:30",
    },
  ];

  return (
    <div>
      <h2>Statistics Page</h2>
      {urls.map((url, index) => (
        <div key={index} style={{ margin: "20px" }}>
          <p><b>{url.shortcode}</b> → {url.original}</p>
          <p>Clicks: {url.clicks}</p>
          <p>Created: {url.createdAt} | Expires: {url.expiresAt}</p>
        </div>
      ))}
    </div>
  );
}

export default Statistics;

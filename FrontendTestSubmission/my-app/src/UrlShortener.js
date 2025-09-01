import React, { useState, useEffect } from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import { Log } from "./log";

function UrlShortener() {
  const token = "<your_access_token_here>";
  const [longUrl, setLongUrl] = useState("");
  const [validity, setValidity] = useState(30);
  const [shortcode, setShortcode] = useState("");
  const [shortUrls, setShortUrls] = useState([]);

  useEffect(() => {
    Log("frontend", "info", "app", "URL Shortener Loaded", token);
  }, []);

  const handleSubmit = () => {
    if (!longUrl) {
      alert("Please enter a URL");
      Log("frontend", "error", "app", "Empty URL submitted", token);
      return;
    }

    const newShortUrl = {
      original: longUrl,
      shortcode: shortcode || Math.random().toString(36).substring(2, 7),
      validity: validity || 30,
      createdAt: new Date().toLocaleString(),
    };

    setShortUrls([...shortUrls, newShortUrl]);

    Log("frontend", "info", "app", `Short URL created: ${newShortUrl.shortcode}`, token);

    setLongUrl("");
    setValidity(30);
    setShortcode("");
  };

  return (
    <Box textAlign="center" mt={5}>
      <TextField
        label="Enter Long URL"
        variant="outlined"
        value={longUrl}
        onChange={(e) => setLongUrl(e.target.value)}
        style={{ margin: "10px", width: "400px" }}
      />
      <br />
      <TextField
        label="Validity (minutes)"
        type="number"
        variant="outlined"
        value={validity}
        onChange={(e) => setValidity(e.target.value)}
        style={{ margin: "10px", width: "400px" }}
      />
      <br />
      <TextField
        label="Custom Shortcode (optional)"
        variant="outlined"
        value={shortcode}
        onChange={(e) => setShortcode(e.target.value)}
        style={{ margin: "10px", width: "400px" }}
      />
      <br />
      <Button variant="contained" color="primary" onClick={handleSubmit}>
        Shorten URL
      </Button>

      <h2 style={{ marginTop: "40px" }}>Generated Short URLs</h2>
      {shortUrls.map((url, index) => (
        <p key={index}>
          <b>{url.shortcode}</b> → {url.original} (valid {url.validity} mins)
        </p>
      ))}
    </Box>
  );
}

export default UrlShortener;

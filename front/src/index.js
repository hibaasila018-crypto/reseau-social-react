import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import { AuthProvider } from "./AuthContext";
import { PostsProvider } from "./PostsContext";

const root = ReactDOM.createRoot(document.getElementById("root"));
  root.render(
  <AuthProvider>
    <PostsProvider>
      <App />
    </PostsProvider>
  </AuthProvider>
);
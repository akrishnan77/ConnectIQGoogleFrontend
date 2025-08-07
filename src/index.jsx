import React from "react";
import { createRoot } from "react-dom/client";
//import Main from "./screens/Main";
import Main from "./screens/MainTeams";
//import Home from "./screens/training/DailyTraining";
//import App from "./components/App";
//import "./index.css";

const container = document.getElementById("root");
const root = createRoot(container);
root.render(<Main />);
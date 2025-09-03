import React, { useEffect } from "react";
import "./index.css";
import axios from "axios";
import Portfolio from "./components/Portfolio";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = BACKEND_URL ? `${BACKEND_URL}/api` : "/api";

function App() {
  useEffect(() => {
    async function ping() {
      try {
        const res = await axios.get(`${API}/`);
        console.log("Backend health:", res.data.message);
      } catch (e) {
        console.log("Backend belum terhubung untuk fitur-fitur (ini normal untuk mock tahap awal)");
      }
    }
    ping();
  }, []);

  return (
    &lt;div className="App"&gt;
      &lt;Portfolio /&gt;
    &lt;/div&gt;
  );
}

export default App;
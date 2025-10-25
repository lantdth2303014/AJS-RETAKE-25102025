import { useEffect, useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import MyClip from "./components/MyClip";
import "./App.css";

function App() {
  const [clips, setClips] = useState([]);

  useEffect(() => {
    fetch("/MyClip.json")
      .then((res) => res.json())
      .then((data) => setClips(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="App">
      <Header />
      <main className="clip-container">
        {clips.map((clip, i) => (
          <MyClip key={i} clip={clip} />
        ))}
      </main>
      <Footer />
    </div>
  );
}

export default App;
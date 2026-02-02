import { useState } from "react";
import "./App.css";
import Layout from "./components/Layout/Layout";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <p className="text-red-500">
        Click on the Vite and React logos to learn more
        <Layout />
      </p>
    </>
  );
}

export default App;

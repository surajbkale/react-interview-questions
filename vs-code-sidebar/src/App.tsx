import { useState } from "react";
import "./App.css";
import { explorer } from "./data/folderData";

function App() {
  const [explorerData, setExplorerData] = useState(explorer);

  console.log(explorerData);

  return <></>;
}

export default App;

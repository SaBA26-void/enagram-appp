import { useMemo, useState } from "react";
import "./App.css";
import { TextArea } from "./components/TextArea";
import { Button } from "./components/Button";
import { diffStrings } from "./utils/diff";
import { Sidebar } from "./components/Sidebar";
import { Topbar } from "./components/Topbar";
import { SwapControl } from "./components/SwapControl";

function App() {
  const [textA, setTextA] = useState<string>("Hello World");
  const [textB, setTextB] = useState<string>("Hello There");
  const [runCount, setRunCount] = useState<number>(0);

  const [result, setResult] = useState<any>(null);
  const [showDiff, setShowDiff] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const handleCompare = () => {
    const start = performance.now();
    const diffResult = diffStrings(textA, textB);
    const end = performance.now();
    setResult(diffResult);
    setShowDiff(true);
    setIsEditing(false);
    setRunCount((c) => c + 1);
  };

  const handleEdit = () => {
    setIsEditing(true);
    setShowDiff(false);
  };

  const swap = () => {
    setTextA(textB);
    setTextB(textA);
  };

  return (
    <div className="shell">
      <Sidebar />
      <div className="workspace">
        <Topbar />
        <div className="wrapper">
          <div className="content">
            <div className="pane-grid">
              <div className="pane">
                <TextArea
                  label=""
                  placeholder="დაიწყე წერა..."
                  value={textA}
                  onChange={setTextA}
                  rows={14}
                  showDiff={showDiff && !isEditing}
                  diffChunks={result?.highlightedA}
                  diffMode="A"
                />
              </div>
              <SwapControl />
              <div className="pane">
                <TextArea
                  label=""
                  placeholder="დაიწყე წერა..."
                  value={textB}
                  onChange={setTextB}
                  rows={14}
                  showDiff={showDiff && !isEditing}
                  diffChunks={result?.highlightedB}
                  diffMode="B"
                />
              </div>
            </div>
            <div className="actions center">
              {showDiff && !isEditing ? (
                <Button onClick={handleEdit}>რედაქტირება</Button>
              ) : (
                <Button onClick={handleCompare}>შედარება</Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

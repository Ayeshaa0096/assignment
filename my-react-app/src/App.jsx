import { useState } from "react";

const INITIAL_BOARD = {
  todo: ["Pin React 18 dependencies", "Push initial commit to Git"],
  doing: ["Scaffold taskflow with Vite + TypeScript"],
  done: [],
};

export default function App() {
  const [slide, setSlide] = useState(20);
  const [doneStep1, setDoneStep1] = useState(false);
  const [board, setBoard] = useState(INITIAL_BOARD);
  const [task, setTask] = useState("");

  function addTask(e) {
    e.preventDefault();
    const trimmed = task.trim();
    if (!trimmed) return;
    setBoard((prev) => ({
      ...prev,
      todo: [trimmed, ...prev.todo],
    }));
    setTask("");
  }

  function moveTask(from, to, index) {
    const item = board[from][index];
    setBoard((prev) => ({
      ...prev,
      [from]: prev[from].filter((_, i) => i !== index),
      [to]: [item, ...prev[to]],
    }));
  }

  function deleteTask(col, index) {
    setBoard((prev) => ({
      ...prev,
      [col]: prev[col].filter((_, i) => i !== index),
    }));
  }

  const panel = {
    background: "#1c120d",
    border: "1px solid #5c3d2e",
    borderRadius: 0,
  };

  const button = {
    background: "#b87a4b",
    color: "#120b08",
    border: "1px solid #d49a6a",
    borderRadius: 0,
    padding: "8px 12px",
    fontWeight: 700,
    cursor: "pointer",
  };

  const input = {
    flex: 1,
    background: "#1c120d",
    color: "#f5ebe0",
    border: "1px solid #734d3a",
    borderRadius: 0,
    padding: "10px 12px",
    outline: "none",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#120b08",
        color: "#f5ebe0",
        fontFamily: "system-ui, -apple-system, sans-serif",
        padding: 24,
      }}
    >
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        {/* Header bar */}
        <header
          style={{
            ...panel,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            padding: "12px 16px",
            marginBottom: 20,
          }}
        >
          <span>React 18 Training · Session 1 · Foundations</span>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <button
              type="button"
              style={button}
              disabled={slide <= 1}
              onClick={() => setSlide((s) => Math.max(1, s - 1))}
            >
              &lt;
            </button>
            <span style={{ minWidth: 56, textAlign: "center" }}>{slide} / 22</span>
            <button
              type="button"
              style={button}
              disabled={slide >= 22}
              onClick={() => setSlide((s) => Math.min(22, s + 1))}
            >
              &gt;
            </button>
          </div>
        </header>

        {/* Assignment details */}
        <section
          style={{
            ...panel,
            borderLeft: "4px solid #b87a4b",
            padding: 24,
            marginBottom: 20,
          }}
        >
          <div
            style={{
              color: "#d49a6a",
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 1,
            }}
          >
            ASSIGNMENT 1
          </div>
          <h1 style={{ margin: "6px 0 18px" }}>
            TaskFlow, part 1: the static board
          </h1>

          <div
            style={{
              background: "#261811",
              border: "1px solid #734d3a",
              borderRadius: 0,
              padding: 14,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 12,
            }}
          >
            <div style={{ textDecoration: doneStep1 ? "line-through" : "none" }}>
              <strong>1</strong> Scaffold <strong>taskflow</strong> with Vite +
              TypeScript, pinned to React 18. Push it to a Git repo.
            </div>
            <button
              type="button"
              style={button}
              onClick={() => setDoneStep1((d) => !d)}
            >
              {doneStep1 ? "Done" : "Mark Done"}
            </button>
          </div>
        </section>

        {/* Add task form */}
        <form
          onSubmit={addTask}
          style={{ display: "flex", gap: 8, marginBottom: 16 }}
        >
          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Add a board task..."
            style={input}
          />
          <button type="submit" style={button}>
            Add
          </button>
        </form>

        {/* Board columns */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 12,
          }}
        >
          {[
            ["todo", "To Do"],
            ["doing", "In Progress"],
            ["done", "Done"],
          ].map(([key, title]) => (
            <div key={key} style={{ ...panel, padding: 14 }}>
              <h3 style={{ margin: "0 0 12px", color: "#d49a6a" }}>
                {title} ({board[key].length})
              </h3>
              {board[key].map((item, i) => (
                <div
                  key={`${key}-${i}-${item}`}
                  style={{
                    background: "#2a1b14",
                    border: "1px solid #634232",
                    borderRadius: 0,
                    padding: 10,
                    marginBottom: 8,
                  }}
                >
                  <div style={{ marginBottom: 8 }}>{item}</div>
                  <div style={{ display: "flex", gap: 6 }}>
                    {key !== "todo" && (
                      <button
                        type="button"
                        style={{ ...button, padding: "4px 8px", fontSize: 12 }}
                        onClick={() =>
                          moveTask(key, key === "done" ? "doing" : "todo", i)
                        }
                      >
                        &larr;
                      </button>
                    )}
                    {key !== "done" && (
                      <button
                        type="button"
                        style={{ ...button, padding: "4px 8px", fontSize: 12 }}
                        onClick={() =>
                          moveTask(key, key === "todo" ? "doing" : "done", i)
                        }
                      >
                        &rarr;
                      </button>
                    )}
                    <button
                      type="button"
                      style={{
                        ...button,
                        background: "#3a1d17",
                        color: "#f5ebe0",
                        borderColor: "#8c4a3b",
                        padding: "4px 8px",
                        fontSize: 12,
                        marginLeft: "auto",
                      }}
                      onClick={() => deleteTask(key, i)}
                    >
                      Del
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
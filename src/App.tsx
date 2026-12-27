const year = new Date().getFullYear();

export function App() {
  return (
    <main style={{ display: "grid", placeContent: "center", textAlign: "center", minHeight: "100vh", fontFamily: "system-ui" }}>
      <h1>Welcome to Thilo-AI</h1>
      <p>Built with Thilo-AI, deployed by GitHub Actions. {year}</p>
    </main>
  );
}

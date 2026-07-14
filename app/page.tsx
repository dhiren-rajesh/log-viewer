export default async function Home() {
  const path = "http://localhost:3000/api/log";
  const response = await fetch(path, { cache: "no-store" });
  const data = await response.json();
  return (
    <div>
     <h1>Log Viewer</h1>
      <pre>Data: {JSON.stringify(data.fileLog, null, 2)}</pre>
    </div>
  );
}

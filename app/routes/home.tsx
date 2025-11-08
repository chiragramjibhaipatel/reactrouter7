import { useLoaderData } from "react-router";
import type { Route } from "./+types/home";

// This runs on the SERVER before rendering
export function loader({ request }: Route.LoaderArgs) {
  const currentTime = new Date().toLocaleString();

  return {
    message: "Hello from the server!",
    serverTime: currentTime,
    url: request.url,
  };
}

// This is your React component
export default function Home({ loaderData }: Route.ComponentProps) {
  return (
    <div style={{ fontFamily: "system-ui, sans-serif", padding: "2rem" }}>
      <h1>🚀 React Router 7 - Bare Minimum</h1>

      <div style={{ marginTop: "2rem", padding: "1rem", background: "#f0f0f0", borderRadius: "8px" }}>
        <h2>Server Data (from loader):</h2>
        <p><strong>Message:</strong> {loaderData.message}</p>
        <p><strong>Server Time:</strong> {loaderData.serverTime}</p>
        <p><strong>Request URL:</strong> {loaderData.url}</p>
      </div>

      <div style={{ marginTop: "2rem", padding: "1rem", background: "#e3f2fd", borderRadius: "8px" }}>
        <h2>How it works:</h2>
        <ol style={{ lineHeight: "1.8" }}>
          <li><code>loader()</code> runs on the SERVER before rendering</li>
          <li>Data is passed to the component via <code>loaderData</code></li>
          <li>The page is rendered on the server with the data</li>
          <li>HTML is sent to the browser (fast first load!)</li>
          <li>React "hydrates" and makes it interactive</li>
        </ol>
      </div>
    </div>
  );
}

import Child1 from "./components/Child1";
import Child2 from "./components/Child2";

export default function Home() {
  return (
    <main style={{ padding: 32, color: 'blue' , border: '2px solid blue' }}>
      <h1>Feature Flag Demo Parent - Server component</h1>
      <p>This example uses cookie to set server feature flags and vercel flags sdk to parse it</p>
      <Child1 />
      <Child2 />
    </main>
  );
}

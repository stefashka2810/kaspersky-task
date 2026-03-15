import "./App.css";
import AppRouter from "./app/router";
import QueryProvider from "./app/provider/query-provider.tsx";

function App() {
  return (
    <QueryProvider>
      <AppRouter></AppRouter>
    </QueryProvider>
  );
}

export default App;

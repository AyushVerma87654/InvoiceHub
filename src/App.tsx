import type { FC } from "react";
import HomePage from "./HomePage";

interface AppProps {}

const App: FC<AppProps> = () => {
  return (
    <div className="px-1.5 py-3 bg-(--primary)">
      <HomePage />
    </div>
  );
};

export default App;

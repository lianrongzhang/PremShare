import LandingPage from "./pages/LandingPage";
import { navigateTo } from "./utils/routes";

function App() {
  function closeAuth() {
    navigateTo("home");
  }

  return <LandingPage onLogin={closeAuth} />;
}

export default App;

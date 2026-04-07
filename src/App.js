import "./App.css";
import { UserProvider } from "./context/UserContext";
import UsersPage from "./pages/UsersPage";

function App() {
  return (
    <UserProvider>
      <div className="app">
        <UsersPage />
      </div>
    </UserProvider>
  );
}

export default App;

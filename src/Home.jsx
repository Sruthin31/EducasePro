import { Routes,Route } from "react-router-dom";
import LoginPage from "./LoginPage";
import App from "./App";
import CreatePage from "./CreatePage";
import AccountPage from "./AccountPage";

function Home() {
    return (
            <Routes>
                <Route path="/" element={<App />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/create" element={<CreatePage />} />
                <Route path="/account" element={<AccountPage />} />
            </Routes>
                );
}
export default Home
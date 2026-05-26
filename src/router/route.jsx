import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../pages/login";
import Register from "../pages/register";
import Dashboard from "../pages/dashboars";


function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />}></Route>
                <Route path="/register" element={< Register/>}></Route>
                <Route path="/dashboard" element={< Dashboard/>}></Route>
            </Routes>
        </BrowserRouter>
    )
}

export default AppRouter; 






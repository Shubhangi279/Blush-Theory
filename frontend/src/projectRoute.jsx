import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./components/App";
import Home from "./components/Home";
import Login from "./components/Login";
import Adduser from "./components/Adduser";
import Showuser from "./components/Showuser";
import Rev1 from "./Rev1";
import Pagenotfound from "./components/Pagenotfound";

const routeValue = (
    <BrowserRouter>
        <Routes>
            <Route path= "/" element={<App />}>
                <Route path="" element={<Home />} />
                <Route path="login" element={<Login/>} />
                <Route path="adduser" element={<Adduser />} />
                <Route path="showuser" element={<Showuser />} />
                <Route path="rev1" element={<Rev1 p1="100" p2="hello" />} />
                <Route path="*" element={<Pagenotfound />} />
            </Route>
        </Routes>
    </BrowserRouter>

);

export default routeValue;

import './App.css'
import Login from "./components/Login.tsx";
import {Route, Routes} from "react-router-dom";
import Menu from "./components/Menu.tsx";
import Error from "./components/Error.tsx";

function App() {



    return (
        <Routes>
            <Route path={'*'} element={<Login />} />
            <Route path={'/login'} element={<Login />} />
            <Route path={'/menu'} element={<Menu />} />
            <Route path={'/error'} element={<Error />}/>
        </Routes>
    )
}

export default App

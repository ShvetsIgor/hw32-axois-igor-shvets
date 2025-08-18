import {useState} from "react";
import {useNavigate} from "react-router-dom";
import {axiosRequest} from "../api/requests.ts";

const Login = () => {

    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e: { preventDefault: () => void; }) => {
        e.preventDefault();
        const response = await axiosRequest.post("/auth/login", {
            username,
            password
        });
        // console.log("Success", response.data);
        const token = response.data.token;
        // console.log(token);
        axiosRequest.defaults.headers.common["Authorization"] = `Bearer ${token}`;

        if (token) {
            localStorage.setItem("token", token);
            navigate('/menu');
        }
        else
            navigate('/error');
    }
    return (
        <div className={'locin-container'}>
            <p></p>
            <form className={'loginForm'} onSubmit={handleLogin}>
                <label>
                    Login:
                    <input
                        type="text"
                        name="login"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </label>
                <label>
                    Password:
                    <input
                        type="text"
                        name="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </label>
                <input
                    style={{
                        margin: "20px auto",
                    }}
                    type="submit" value="SEND"/>
            </form>
        </div>
    )
};

export default Login;
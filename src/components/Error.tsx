import {useNavigate} from "react-router-dom";


const Error = () => {
    const navigate = useNavigate();

    const errorText = localStorage.getItem("lastError") || "Something went wrong";

    return (
        <div>
            <p>{errorText}</p>
            <button
                onClick={() => navigate('/login')}
            >Back</button>
        </div>
    );
};

export default Error;
import { useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate();

    function handleClick() {
        navigate("/");
    }

    return (
        <div className="page">
            <h1>Login Component</h1>
            <button onClick={handleClick}>Login</button>
        </div>
    );
}

export default Login;
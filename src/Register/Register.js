import { Link } from "react-router-dom";
import "./Register.css";   

function Register() {
  function RegisterMsg() {
    alert("Register Successful");
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Register</h2>

        <input type="text" placeholder="Name" /><br /><br />
        <input type="email" placeholder="Email" /><br /><br />
        <input type="password" placeholder="Password" /><br /><br />

        <button onClick={RegisterMsg}>Register</button><br /><br />

        <button>
          Old Account? <Link to="/Login">Login</Link>
        </button>
      </div>
    </div>
  );
}

export default Register;

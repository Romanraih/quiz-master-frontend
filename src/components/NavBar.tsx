import {  NavLink, useNavigate } from "react-router-dom";
import { AuthContext, type IAuthContext } from "../App";
import { useContext } from "react";
import  "../css/NavBar.css"

function Navbar() {
  const { isAuth, role, setAuthState } = useContext<IAuthContext>(AuthContext);
  const navigate = useNavigate()

  const logoutHandler = () => {
    localStorage.removeItem("accessToken");
    setAuthState({ isAuth: false, role: "guest" });
    navigate("/Home");
  };

  return (
    <div>
      <nav>
        <NavLink className={"nav-item"} to="/">Home</NavLink>
        <NavLink className={"nav-item"} to="/about">About Us</NavLink>
        {isAuth ? (
          <>
            <NavLink className={"nav-item"} to="/profile">Profile</NavLink>
            <NavLink className={"nav-item"} to="/questionset/list">QuestionSet</NavLink>
            
            {role === "admin" && (
              <NavLink className="nav-item" to="/admin/questionset/create">
                Make Question
              </NavLink>
            )}
          
            <button
              className="nav-item"
              style={{ backgroundColor: "transparent", border: "none", cursor: "pointer" }}
              onClick={logoutHandler}> Log out</button>

          </>
        ) : (
          <>
            <NavLink className={"nav-item"} to="/register">Register</NavLink>
            <NavLink className={"nav-item"} to="/login">Login</NavLink>
          </>
        )}
      </nav>
    </div>
  );
}



export default Navbar;
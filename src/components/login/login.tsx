import { useState } from "react";
import { auth } from "../../firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import img from "../../images/login.jpg";
import TextField from "@mui/material/TextField";
import { Link, useNavigate } from "react-router-dom";

interface User {
  id: string;
  name: string;
  age?: number;
}
export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate=useNavigate()
  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      console.log("OK", userCredential.user);
      navigate("dashboard")
    } catch (error: any) {
      console.error("error login:", error.message);
    }
  };
  return (
    <div className="flex items-center place-content-center place-items-center py-5 justify-between mx-2">
      <div className="flex-1">
        <h3>Login</h3>
        <p>Login to access your travelwise account</p>
        <div>
          <label></label>
          {/* <input type="text" /> */}
          <div className="gap-4 grid my-10 mx-1">
            <TextField
              id="outlined-helperText"
              label="email"
              onChange={(e) => setEmail(e.target.value)}
              //   defaultValue="Hello World"
            />
            <TextField
              id="outlined-helperText"
              label="password"
              onChange={(e) => setPassword(e.target.value)}

              //   defaultValue="Hello World"
            />
            <div
              className="bg-blue rounded-[3px] text-white py-2"
              onClick={(e) => login(e)}
            >
              login
            </div>
            <div>
              Dont have an account?{" "}
              <Link to={"signup"}>
                <span className="text-red-500 cursor-pointer">Sign up</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="rounded-4xl w-[50%] h-[500px] object-covr place-content-center place-items-center">
        <img src={img} alt="" className="rounded-4xl  object-cover " />
      </div>
    </div>
  );
}

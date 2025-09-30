import { useState } from "react";
import { auth, db } from "../../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";

import img from "../../images/signup.jpg";
import TextField from "@mui/material/TextField";
import { Link } from "react-router-dom";

interface User {
  id: string;
  name: string;
  age?: number;
}
export default function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      await setDoc(doc(db, "users", user.uid), {
        name,
        email,
        // role: "customer",
        address,
        phone,
        createdAt: serverTimestamp(),
      });

      console.log("OK", user);
    } catch (error: any) {
      console.error("error:", error.message);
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
              label="name"
              onChange={(e) => setName(e.target.value)}
            />
            <TextField
              id="outlined-helperText"
              label="email"
              onChange={(e) => setEmail(e.target.value)}
            />
            <TextField
              id="outlined-helperText"
              label="address"
              onChange={(e) => setAddress(e.target.value)}
            />
            <TextField
              id="outlined-helperText"
              label="phone"
              onChange={(e) => setPhone(e.target.value)}
            />
            <TextField
              id="outlined-helperText"
              label="password"
              onChange={(e) => setPassword(e.target.value)}

              //   defaultValue="Hello World"
            />
            <div
              className="bg-blue rounded-[3px] text-white py-2"
              onClick={(e) => handleRegister(e)}
            >
              login
            </div>
            <div>
              Dont have an account?{" "}
              <Link to={"/"}>
                <span className="text-red-500 cursor-pointer">login</span>
              </Link>{" "}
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

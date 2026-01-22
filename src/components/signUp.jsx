import React, { useState } from "react";
import "../App.css";
const SignUp = () => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [userErr, setUserErr] = useState("");
  const [passwordErr, setPasswordErr] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  function loginHandler(e) {
    e.preventDefault();
    if (!userName && !password) {
      alert("please fill your username and password first");
    }
  }
  console.log(loginHandler);

  function userHandler(e) {
    let item = e.target.value;

    if (item.length < 2) {
      setUserErr("Length must be at least 2 characters");
    } else if (!isNaN(item)) {
      setUserErr("Username must contain letters, not just numbers");
    } else if (item.length > 15) {
      setUserErr("Length must not exceed 15 characters");
    } else if (!/^[a-zA-Z]+$/.test(item)) {
      setUserErr("Only alphabets are allowed");
    } else {
      setUserErr("");
    }

    setUserName(item);
  }
  function passwordhandler(e) {
    let item = e.target.value;

    if (item.length < 6) {
      setPassErr("Password must be at least 6 characters");
    } else if (!/[A-Z]/.test(item)) {
      setPassErr("Password must contain at least one uppercase letter");
    } else if (!/[0-9]/.test(item)) {
      setPassErr("Password must contain at least one number");
    } else if (!/[!@#$%^&*]/.test(item)) {
      setPassErr("Password must contain at least one special character");
    } else {
      setPassErr("");
    }
    setPassword(item);
  }
  return (
    <div className="container">
      <form onSubmit={loginHandler}>
        <h2>Login Form</h2>
        <div className="input-container">
          <label htmlFor="text">Username</label>
          <input
            type="text"
            name="text"
            placeholder="Enter your name"
            onChange={userHandler}
          />{" "}
        </div>
        <span>{userErr}</span>
        <div className="input-container">
          <label htmlFor="password">Password</label>
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Enter your password"
            onChange={passwordhandler}
          />
          <span>{passwordErr}</span>
          {/* <div>
            <input
              type="checkbox"
              id="showPass"
              checked={showPassword}
              onChange={() => setShowPassword(!showPassword)}
            />
            <label htmlFor="showPass">Show Password</label>
          </div> */}
        </div>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default SignUp;

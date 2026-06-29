import React, { useState } from "react";
import { v1AxiosInstance } from "../services/axios";
import { AUTH_ENDPOINTS } from "../constant";

const Login = () => {
  const [email, setEmail] = useState("john1.doe@gmail.com");
  const [password, setPassword] = useState("123456");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        email,
        password,
      };

      const response = await v1AxiosInstance.post(
        AUTH_ENDPOINTS.LOGIN,
        payload,
      );
      const loginResponse = response.data.data;
      localStorage.setItem("user", JSON.stringify(loginResponse.user));
      localStorage.setItem("access_token", loginResponse.accessToken);
      localStorage.setItem("refresh_token", loginResponse.refreshToken);
      console.log(data);
    } catch (error) {
      console.error("Failed to Login: ", error.message);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;

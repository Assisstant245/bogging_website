import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Loader from "../comp/Loader";

const Login = () => {
  const [loader, setLoader] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [type, setType] = useState("A");
  const navigate = useNavigate();

  const notifySuccess = (message) => toast.success(message);
  const notifyError = (message) => toast.error(message);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoader(true);

    try {
      const { data } = await axios.post(
        `${import.meta.env.VITE_API_URL}/adminLogin`,
        { email, password, type }
      );

      console.log("Response Data:", data); // Debugging log to inspect response structure

      // Adjust these checks based on the actual response structure
      if (data.req_status === 422) {
        notifyError("Validation Error: " + JSON.stringify(data.message));
      } else if (data.req_status === 401) {
        notifyError(data.message);
      } else if (data.req_status === 200) {
        const user = data.user || data.data; // Adjust if needed based on response structure
        sessionStorage.setItem("isLoggedIn", "true");
        sessionStorage.setItem("userId", user.id);
        sessionStorage.setItem("userName", user.name);
        sessionStorage.setItem("userEmail", user.email);
        sessionStorage.setItem("userType", user.type);
        notifySuccess("Login successful!");
        navigate("/");
      } else {
        notifyError("Unexpected response structure.");
      }
    } catch (error) {
      notifyError("Login failed. Please try again.");
      console.error("Login error:", error);
    } finally {
      setLoader(false);
    }
  };

  return (
    <div className="app">
      <div className="app-wrap">
        {loader && <Loader />}
        <div className="app-content">
          <ToastContainer />
          <div className="bg-white">
            <div className="container-fluid p-0">
              <div className="row no-gutters">
                <div className="col-sm-6 col-lg-5 align-self-center">
                  <div className="d-flex align-items-center h-100-vh">
                    <div className="login p-50">
                      <h1 className="mb-2">Welcome IT Sizzle Admin</h1>
                      <p>Please login to your account.</p>

                      <form onSubmit={handleLogin} className="mt-3">
                        <div className="form-group">
                          <label>Email*</label>
                          <input
                            type="email"
                            className="form-control"
                            placeholder="Email Address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                          />
                        </div>

                        <div className="form-group">
                          <label>Password*</label>
                          <input
                            type="password"
                            className="form-control"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                          />
                        </div>

                        <button
                          type="submit"
                          className="btn btn-primary text-uppercase mt-3"
                          disabled={loader || !email || !password}
                        >
                          {loader ? "Signing In..." : "Sign In"}
                        </button>
                      </form>
                    </div>
                  </div>
                </div>

                <div className="col-sm-6 col-lg-7 bg-gradient">
                  <div className="d-flex align-items-center h-100">
                    <img
                      className="img-fluid mx-auto"
                      src="assets/img/bg/login.svg"
                      alt="Login Illustration"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

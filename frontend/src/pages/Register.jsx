import { useState } from "react";
import { Link } from "react-router-dom";
import { registerUser } from "../services/authService";

function Register() {

    const [user, setUser] = useState({
        name: "",
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await registerUser(user);

            alert(response.data);

            setUser({
                name: "",
                email: "",
                password: ""
            });

        } catch (error) {
            console.error(error);
            alert("Registration Failed");
        }
    };

    return (
  <div
    style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background:
        "linear-gradient(135deg, #1f1c2c 0%, #928dab 100%)",
      padding: "20px"
    }}
  >
    <div
      style={{
        width: "100%",
        maxWidth: "450px",
        background: "rgba(255,255,255,0.12)",
        backdropFilter: "blur(18px)",
        borderRadius: "24px",
        padding: "40px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
        color: "#fff"
      }}
    >
      <form onSubmit={handleSubmit}>
        <h1
          style={{
            textAlign: "center",
            marginBottom: "10px"
          }}
        >
          Create Account ✨
        </h1>

        <p
          style={{
            textAlign: "center",
            opacity: 0.8,
            marginBottom: "30px"
          }}
        >
          Start organizing your tasks with ConsistIQ
        </p>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={user.name}
          onChange={handleChange}
          required
          style={{
            width: "100%",
            padding: "14px",
            marginBottom: "15px",
            borderRadius: "12px",
            border: "none",
            outline: "none"
          }}
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={user.email}
          onChange={handleChange}
          required
          style={{
            width: "100%",
            padding: "14px",
            marginBottom: "15px",
            borderRadius: "12px",
            border: "none",
            outline: "none"
          }}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={user.password}
          onChange={handleChange}
          required
          style={{
            width: "100%",
            padding: "14px",
            marginBottom: "20px",
            borderRadius: "12px",
            border: "none",
            outline: "none"
          }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "14px",
            border: "none",
            borderRadius: "12px",
            background: "#ff6b6b",
            color: "#fff",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          Create Account
        </button>

        <p
          style={{
            textAlign: "center",
            marginTop: "20px"
          }}
        >
          Already Registered?{" "}
          <Link
            to="/"
            style={{
              color: "#ffd166",
              textDecoration: "none",
              fontWeight: "bold"
            }}
          >
            Login Here
          </Link>
        </p>
      </form>
    </div>
  </div>
);
}

export default Register;
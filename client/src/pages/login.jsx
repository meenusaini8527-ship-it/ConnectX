import { Link } from "react-router-dom";

function Login() {
    const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch(
      "http://localhost:5000/api/auth/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: e.target.email.value,
          password: e.target.password.value,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.message);
      return;
    }

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    alert("Login successful 🎉");

    window.location.href = "/chat";

    console.log("Logged in user:", data.user);

  } catch (error) {
    console.error("Login error:", error);
    alert("Unable to connect to server");
  }
};
  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="auth-logo">
          <div className="logo-icon">C</div>
          <span>
            Connect<span className="highlight">X</span>
          </span>
        </div>

        <div className="auth-heading">
          <h1>Welcome back</h1>
          <p>Sign in to continue your conversations.</p>
        </div>

       <form className="auth-form" onSubmit={handleLogin}>
          <div className="input-group">
            <label>Email address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
            />
          </div>

          <div className="input-group">
            <div className="password-label">
              <label>Password</label>
              <a href="#">Forgot password?</a>
            </div>

            <input
              type="password"
              name="password"
              placeholder="Enter your password"
            />
          </div>

          <button type="submit" className="auth-button">
            Sign in
          </button>

        </form>

        <div className="divider">
          <span>or continue with</span>
        </div>

        <button className="google-button">
          <span>G</span>
          Continue with Google
        </button>

        <p className="auth-switch">
          Don't have an account?
          <Link to="/register"> Create account</Link>
        </p>

      </div>
    </div>
  );
}

export default Login;
import { Link } from "react-router-dom";

function Register() {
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
          <h1>Create your account</h1>
          <p>Join ConnectX and start connecting.</p>
        </div>

        <form className="auth-form">

          <div className="input-group">
            <label>Full name</label>

            <input
              type="text"
              placeholder="Enter your name"
            />
          </div>

          <div className="input-group">
            <label>Email address</label>

            <input
              type="email"
              placeholder="you@example.com"
            />
          </div>

          <div className="input-group">
            <label>Password</label>

            <input
              type="password"
              placeholder="Create a password"
            />
          </div>

          <div className="terms">
            <input type="checkbox" />

            <span>
              I agree to the Terms of Service and Privacy Policy.
            </span>
          </div>

          <button type="submit" className="auth-button">
            Create account
          </button>

        </form>

        <p className="auth-switch">
          Already have an account?
          <Link to="/login"> Sign in</Link>
        </p>

      </div>
    </div>
  );
}

export default Register;

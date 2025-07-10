import { useState } from 'react';
import { Link } from 'react-router-dom';
import './signin.scss';

export default function Signin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault(); // prevent page reload
    console.log('Email:', email);
    console.log('Password:', password);

    // TODO: Replace this with real sign-in logic
    // Example:
    // authService.login(email, password).then(...).catch(...);
  };

  return (
    <div className="signin-wrapper">
      <div className="signin-top">
        <p>
          Don’t have an account?{' '}
          <Link to="/auth/signup" className="signup-link">
            Sign up
          </Link>
        </p>
      </div>

      <form className="signin-form" onSubmit={handleSubmit}>
        <h2>Sign In</h2>

        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder=" "
          required
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder=" "
          required
        />

        <button type="submit">Sign In</button>

        <Link to="/auth/forgot-password" className="forgot-link">
          Forgot password?
        </Link>
      </form>
    </div>
  );
}

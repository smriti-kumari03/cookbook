import './signup.scss';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Signup() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    // Optional: Add API call here to create account

    // Navigate to signup congratulations page and pass email if needed
    navigate('/auth/congratulations', { state: { email } });
  };

  return (
    <div className="signup-container">
      <div className="signup-top">
        Already have an account? <Link to="/auth/login" className="signin-link">Sign in</Link>
      </div>
      <form className="signup-form" onSubmit={handleSubmit}>
        <h2>Sign Up</h2>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          placeholder=" "
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
}

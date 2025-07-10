import './signup.scss';
import { Link } from 'react-router-dom';

export default function Signup() {
  return (
    <div className="signup-container">
      <div className="signup-top">
        Already have an account? <Link to="/auth/login">Sign in</Link>
      </div>
      <form className="signup-form">
        <h2>Sign Up</h2>
        <label htmlFor="email">Email</label>
        <input id="email" type="email" placeholder="Email" />

        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
}

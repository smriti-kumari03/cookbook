import './signin.scss';
import { Link } from 'react-router-dom';

export default function Signin() {
  return (
    <div className="signin-wrapper">
      <div className="signin-top">
        <p>Don’t have an account? <Link to="/auth/signup" className="signup-link">Sign up</Link></p>
      </div>
      <form className="signin-form">
        <h2>Sign In</h2>
        <label>Email</label>
        <input type="email" placeholder="Email" required />
        
        <label>Password</label>
        <input type="password" placeholder="Password" required />
        
        <button type="submit">Sign In</button>
        
        <Link to="/auth/forgot-password" className="forgot-link">Forgot password?</Link>
      </form>
    </div>
  );
}

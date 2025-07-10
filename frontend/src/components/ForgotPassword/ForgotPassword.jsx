import './ForgotPassword.scss';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    // Optionally: Trigger API call here before navigating

    // Redirect to forgot-congrats and pass email via state
    navigate('/auth/congrats', { state: { email } });
  };

  return (
    <div className="forgot-password-container">
      <form className="forgot-password-form" onSubmit={handleSubmit}>
        <h2></h2>

        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          placeholder=" "
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button type="submit">Send Reset Link</button>
      </form>
    </div>
  );
}

import './ResetPassword.scss';
import { useState } from 'react';

export default function ResetPassword() {
  const [validationCode, setValidationCode] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    alert('Password reset successful!');
  };

  return (
    <div className="auth-container">
      <div className="auth-right">
        <form className="form" onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="code">Validation Code</label>
            <input
              id="code"
              type="text"
              value={validationCode}
              onChange={(e) => setValidationCode(e.target.value)}
              required
            />
          </div>

          <div className="password-pair top-gap">
            <div className="input-group">
              <label htmlFor="password">New Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <label htmlFor="confirmPassword">Repeat Password</label>
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button className="submit-btn" type="submit">
            Set a New Password
          </button>
        </form>
      </div>
    </div>
  );
}

import useAuthViewModel from './AuthViewModel';

export default function AuthView() {
  const {
    email,
    password,
    mode,
    loading,
    error,
    user,
    setEmail,
    setPassword,
    handleSubmit,
    toggleMode,
  } = useAuthViewModel();

  const title = mode === 'login' ? 'Login' : 'Create Account';
  const toggleText = mode === 'login' ? 'Need an account?' : 'Already have an account?';
  const submitLabel = mode === 'login' ? 'Login' : 'Register';

  return (
    <div className="auth-view">
      <div className="auth-card">
        <h2>{title}</h2>

        <form
          className="auth-form"
          onSubmit={(event) => {
            event.preventDefault();
            void handleSubmit();
          }}
        >
          <div className="auth-field">
            <label htmlFor="auth-email">Email</label>
            <input
              id="auth-email"
              name="email"
              type="email"
              placeholder="Email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="auth-password">Password</label>
            <input
              id="auth-password"
              name="password"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>

          <button className="auth-submit-button" type="submit" disabled={loading}>
            {loading ? 'Submitting...' : submitLabel}
          </button>
        </form>

        {error && (
          <p className="auth-error" role="alert">
            {error}
          </p>
        )}

        <div className="auth-actions">
          <button className="auth-toggle-button" type="button" onClick={toggleMode} disabled={loading}>
            {toggleText}
          </button>

          <p className="auth-status">{user ? `Signed in as ${user.email}` : 'Not signed in'}</p>
        </div>
      </div>
    </div>
  );
}

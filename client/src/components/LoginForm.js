import { useState } from 'react';
import '../styles/login-form.css';

function LoginForm({ onSubmit, isLoading, errorMessage, serverUrl }) {
  const [name, setName] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit(name);
  }

  return (
    <section className="login-card">
      <div className="login-copy">
        <h2>Вхід до чату</h2>
        <p>
          Вкажіть своє ім’я, після чого ви зможете спілкуватися з іншими
          користувачами в локальній мережі.
        </p>
      </div>

      <form className="login-form" onSubmit={handleSubmit}>
        <label className="login-label" htmlFor="name">
          Ім’я користувача
        </label>
        <input
          id="name"
          className="login-input"
          type="text"
          placeholder="Наприклад, Andrii"
          maxLength={24}
          value={name}
          onChange={(event) => setName(event.target.value)}
          disabled={isLoading}
        />

        <button className="login-button" type="submit" disabled={isLoading}>
          {isLoading ? 'Підключення...' : 'Увійти'}
        </button>
      </form>

      <div className="login-footer">
        <span>Сервер:</span>
        <code>{serverUrl}</code>
      </div>

      {errorMessage ? <p className="login-error">{errorMessage}</p> : null}
    </section>
  );
}

export default LoginForm;

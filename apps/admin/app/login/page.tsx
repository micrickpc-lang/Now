import { login } from "../actions";

export default async function Login({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const error = (await searchParams).error;
  return (
    <main className="login-shell">
      <section className="login-card">
        <div className="brand-mark">С</div>
        <p className="eyebrow">СЕЙЧАС</p>
        <h1>Вход в панель</h1>
        <p className="muted">Для сотрудников службы модерации</p>
        {error && (
          <p className="error" role="alert">
            Неверная почта или пароль.
          </p>
        )}
        <form action={login} className="form-stack">
          <label>
            Рабочая почта
            <input name="email" type="email" autoComplete="username" required />
          </label>
          <label>
            Пароль
            <input
              name="password"
              type="password"
              autoComplete="current-password"
              minLength={12}
              required
            />
          </label>
          <button type="submit">Войти</button>
        </form>
      </section>
    </main>
  );
}

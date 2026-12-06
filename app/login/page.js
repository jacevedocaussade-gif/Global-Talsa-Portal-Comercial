export default async function Login({ searchParams }) {
  const sp = await searchParams;
  return (
    <main className="login">
      <form method="post" action="/api/login" className="login-card">
        <img src="/logo.svg" alt="" width="48" height="48" />
        <h1>Portal Comercial</h1>
        <p className="muted">Global Talsa Fresh</p>
        {sp?.error && <p className="err">Usuario o contraseña incorrectos.</p>}
        <label>Usuario<input name="user" autoComplete="username" required autoFocus /></label>
        <label>Contraseña<input name="pass" type="password" autoComplete="current-password" required /></label>
        <button type="submit">Entrar</button>
      </form>
    </main>
  );
}

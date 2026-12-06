export default async function Login({ searchParams }) {
  const sp = await searchParams;
  return (
    <main className="login">
      <form method="post" action="/api/login" className="login-card">
        <div className="login-brand"><img src="/brand-mark.png" alt="" width="48" height="48" /><img src="/brand-word.png" alt="global·talsa" height="24" /></div>
        <div className="rule" />
        <h1>Portal Comercial</h1>
        {sp?.error && <p className="err">Usuario o contraseña incorrectos.</p>}
        <label>Usuario<input name="user" autoComplete="username" required autoFocus /></label>
        <label>Contraseña<input name="pass" type="password" autoComplete="current-password" required /></label>
        <button type="submit">Entrar</button>
      </form>
    </main>
  );
}

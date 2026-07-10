function AuthModal({ authMode, error, loginForm, onClose, onSubmit, onUpdate }) {
  return (
    <div className="login-overlay" role="dialog" aria-modal="true" aria-labelledby="loginTitle">
      <button className="overlay-backdrop" type="button" aria-label="關閉登入" onClick={onClose} />
      <form className="login-panel modal-login" onSubmit={onSubmit}>
        <div className="modal-header">
          <div>
            <p className="eyebrow">Start now</p>
            <h2 id="loginTitle">{authMode === "signup" ? "註冊 PremShare" : "登入 PremShare"}</h2>
            <p>
              {authMode === "signup"
                ? "建立 demo 帳號即可體驗開團、找團與信用分流程。"
                : "目前是前端 demo，登入資料只會存在你的瀏覽器本機。"}
            </p>
          </div>
          <button className="close-button" type="button" onClick={onClose} aria-label="關閉登入">
            X
          </button>
        </div>
        <label>
          顯示名稱
          <input
            name="name"
            value={loginForm.name}
            onChange={onUpdate}
            placeholder="例如 Talen"
            maxLength="24"
          />
        </label>
        <label>
          Email
          <input
            name="email"
            type="email"
            value={loginForm.email}
            onChange={onUpdate}
            placeholder="you@example.com"
            required
          />
        </label>
        {error ? <p className="form-error">{error}</p> : null}
        <button className="primary-button" type="submit">
          {authMode === "signup" ? "完成註冊" : "完成登入"}
        </button>
      </form>
    </div>
  );
}

export default AuthModal;

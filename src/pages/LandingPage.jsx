import { useEffect, useState } from "react";
import AuthModal from "../components/AuthModal";
import InfoBlock from "../components/InfoBlock";
import ScoreStep from "../components/ScoreStep";
import { createId } from "../utils/id";
import { getHashRoute, navigateTo } from "../utils/routes";

function LandingPage({ onLogin }) {
  const [loginForm, setLoginForm] = useState({
    name: "",
    email: "",
  });
  const [error, setError] = useState("");
  const [route, setRoute] = useState(getHashRoute);
  const showLogin = route === "login" || route === "signup";
  const authMode = route === "signup" ? "signup" : "login";

  useEffect(() => {
    function syncRoute() {
      const nextRoute = getHashRoute();
      setRoute(nextRoute);

      if (["home", "benefits", "mechanism"].includes(nextRoute)) {
        document
          .querySelector(`#${nextRoute}`)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    if (!window.location.hash) {
      navigateTo("home");
    }

    syncRoute();
    window.addEventListener("hashchange", syncRoute);
    return () => window.removeEventListener("hashchange", syncRoute);
  }, []);

  function updateLoginForm(event) {
    const { name, value } = event.target;
    setLoginForm((current) => ({ ...current, [name]: value }));
  }

  function submitLogin(event) {
    event.preventDefault();

    if (!loginForm.email.includes("@")) {
      setError("請輸入可辨識的 Email。");
      return;
    }

    onLogin({
      id: createId(),
      name: loginForm.name.trim() || "PremShare 使用者",
      email: loginForm.email.trim(),
      verified: false,
    });
  }

  function openAuth(mode) {
    navigateTo(mode);
  }

  return (
    <main className="landing-page">
      <nav className="landing-nav" aria-label="首頁導覽">
        <a className="brand landing-brand" href="#/home">
          <div className="brand-mark">P</div>
          <div>
            <strong>PremShare</strong>
            <span>訂閱組隊媒合</span>
          </div>
        </a>
        <div className="landing-links">
          <a className={route === "home" ? "active" : ""} href="#/home">
            首頁
          </a>
          <a className={route === "benefits" ? "active" : ""} href="#/benefits">
            平台優點
          </a>
          <a className={route === "mechanism" ? "active" : ""} href="#/mechanism">
            信用評分
          </a>
        </div>
        <div className="auth-actions">
          <button className="nav-login-button" type="button" onClick={() => openAuth("login")}>
            登入
          </button>
          <button className="nav-signup-button" type="button" onClick={() => openAuth("signup")}>
            註冊
          </button>
        </div>
      </nav>

      <section className="landing-hero" id="home">
        <div className="landing-copy">
          <h1>
            <span>聰明分攤訂閱</span><br/>找到可信任的開團夥伴
          </h1>
          <p>
            PremShare 協助使用者媒合串流影音、AI 工具與生產力服務的合租團隊。
          </p>

          <div className="landing-actions">
            <button className="hero-cta" type="button" onClick={() => openAuth("signup")}>
              登入體驗
            </button>
          </div>
        </div>
      </section>

      <section className="explain-grid" id="benefits" aria-label="平台目標與優點">
        <InfoBlock
          label="目標"
          title="將各個工具的"
          text="使用者不用再到處問朋友或手動整理名單，而是用統一欄位說明服務、方案、名額、費用與使用規範。"
        />
        <InfoBlock
          label="優點"
          title="先媒合，後金流"
          text="初期不碰代收款，降低營運與爭議成本，先驗證需求、累積成功成團紀錄，再考慮加入代收服務。"
        />
        <InfoBlock
          label="安全"
          title="避免變成帳密販售市場"
          text="平台強調官方家庭、團隊或多人方案，開團者需說明規範，也要確認服務條款與帳號安全。"
        />
      </section>

      <section className="mechanism-section" id="mechanism">
        <div className="section-heading">
          <p className="eyebrow">Trust score</p>
          <h2>信用評分機制</h2>
          <p>信用分不是保證交易，而是幫助使用者判斷對方是否可靠，讓媒合排序和風險提醒更有依據。</p>
        </div>

        <div className="score-explainer">
          <ScoreStep score="+10" title="完成驗證" text="Email、手機或身份資料越完整，初始可信度越高。" />
          <ScoreStep score="+5" title="穩定參與" text="準時回覆、準時續團、依約付款回報會提高分數。" />
          <ScoreStep score="-8" title="爭議紀錄" text="被檢舉、無故失聯、退出未通知會降低分數並影響推薦。" />
          <ScoreStep score="風險" title="團隊標籤" text="低、中、高風險標籤會提醒使用者確認方案條款與帳號安全。" />
        </div>
      </section>

      {showLogin ? (
        <AuthModal
          authMode={authMode}
          error={error}
          loginForm={loginForm}
          onClose={() => navigateTo("home")}
          onSubmit={submitLogin}
          onUpdate={updateLoginForm}
        />
      ) : null}
    </main>
  );
}

export default LandingPage;

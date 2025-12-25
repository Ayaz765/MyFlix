import { Link } from "react-router-dom";
import { UI_CONFIG } from "../../config/uiConfig";
import { useTranslation } from "react-i18next";

export default function Homepage() {
  const backdrop = UI_CONFIG.homepage.backdrop;
  const { t, i18n } = useTranslation();

  return (
    <div
      className="min-h-screen bg-cover bg-center relative text-white"
      style={{
        backgroundImage: `
          linear-gradient(
            to top,
            rgba(0,0,0,0.9),
            rgba(0,0,0,0.6),
            rgba(0,0,0,0.9)
          ),
          url(${backdrop})
        `,
      }}
    >
  
      <header className="flex items-center justify-between px-10 py-6">
        <h1 className="text-red-600 text-3xl font-extrabold">
          MYFLIX
        </h1>

        <div className="flex items-center gap-2">
       
          <select
            value={i18n.language}
            onChange={(e) => i18n.changeLanguage(e.target.value)}
            className="bg-black/60 text-white border border-gray-500 rounded px-3 py-1.5 text-sm"
          >
            <option value="en">English</option>
            <option value="hi">हिन्दी</option>
          </select>

     
          <Link
            to="/signin"
            className="bg-red-600 hover:bg-red-700 px-4 py-1.5 rounded text-sm font-semibold"
          >
            {t("signin")}
          </Link>
        </div>
      </header>


      <div className="flex flex-col items-center justify-center text-center px-6 mt-28">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold max-w-4xl">
          {t("unlimited")}
        </h2>

        <p className="mt-4 text-lg md:text-xl">
          {t("price")}
        </p>

        <p className="mt-6 text-base md:text-lg">
          {t("ready")}
        </p>

        {/* EMAIL + CTA */}
        <div className="mt-6 flex flex-col sm:flex-row gap-3 w-full max-w-xl">
          <input
            type="email"
            placeholder="Email address"
            className="flex-1 px-4 py-4 rounded bg-black/70 border border-gray-500 focus:outline-none"
          />

          <Link
            to="/signup"
            className="bg-red-600 hover:bg-red-700 px-6 py-4 rounded text-lg font-semibold"
          >
            {t("getStarted")} →
          </Link>
        </div>
      </div>
    </div>
  );
}

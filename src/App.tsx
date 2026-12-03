import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CookiesProvider } from "react-cookie";
import "./App.css";
import MainPage from "./pages/MainPage/MainPage";
import PrivacyPolicy from "./pages/PrivacyPolicy/PrivacyPolicy";
import FensterreinigungPage from "./pages/FensterreinigungPage/FensterreinigungPage";
import BueroreinigungPage from "./pages/BueroreinigungPage/BueroreinigungPage";
import NotFound from "./pages/NotFound/NotFound";
import CookieConsent from "./components/shared/CookieConsent/CookieConsent";

function App() {
  return (
    <CookiesProvider>
      <Router>
        <div>
          <Routes>
            <Route path="/" element={<MainPage />} />
            <Route
              path="/datenschutzerklaerung"
              element={<PrivacyPolicy />}
            />
            {/* Service subpages (tabs are listed in data/serviceNav.ts) */}
            <Route
              path="/augsburg/fensterreinigung"
              element={<FensterreinigungPage />}
            />
            <Route
              path="/augsburg/bueroreinigung"
              element={<BueroreinigungPage />}
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <CookieConsent />
        </div>
      </Router>
    </CookiesProvider>
  );
}

export default App;
import "./Terms.css";
import { privacyData } from "./termsData";

const PrivacyPolicy = () => {

  return(
    <div className="terms-container">
      <span className="terms-updated">Last Updated: December 23, 2026</span>

      <span className="terms-sub">BA Brew is a private, non-commercial drink ordering platform intended for household and family use. We respect your privacy and are committed to protecting your personal information.</span>
      
      <div className="terms-data-wrapper">
        {privacyData.map((data) => (
          <div className="terms">
            <span className="terms-label">{data.label}</span>

            <span>{data.info}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default PrivacyPolicy;
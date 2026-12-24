import "./Terms.css";
import { termsConditionsData } from "./termsData";

const TermsConditions = () => {

  return(
    <div className="terms-container">
      <span className="terms-updated">Last Updated: December 23, 2026</span>

      <div className="terms-data-wrapper">
        {termsConditionsData.map((data) => (
          <div className="terms">
            <span className="terms-label">{data.label}</span>

            <span>{data.info}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TermsConditions;
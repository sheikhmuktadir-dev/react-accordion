import Style from "./faq.module.css";
import faqData from "./Data.json";
import Accordion from "./Accordion";

export default function FaqPage() {
  const { heading = "", paragraph = "", faqs = [] } = faqData || {};

  // fallback: no FAQs found → nothing renders
  if (!faqs?.length) return null;

  return (
    <div className={Style.faqSection}>
      <div className={Style.faqContainer}>
        <div className={Style.faqHeadingArea}>
          <h1 className={Style.title}>{heading}</h1>
          <p className={Style.description}>{paragraph}</p>
        </div>

        {/* passing faq data to accordion */}
        <Accordion accordionData={faqs} />
      </div>
    </div>
  );
}

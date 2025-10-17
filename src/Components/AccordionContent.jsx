import Style from "./faq.module.css";

export default function AccordionContent({
  accordionContentData = "Plz pass currect content",
  accordionCheck = null,
  accordion,
}) {
  // fallback: no id or name etc provided
  if (accordionCheck === null) return null;
  return (
    <div
      className={`${Style.accordionContent} ${
        accordion === accordionCheck && Style.accordionContentShow
      }`}
    >
      <p className={Style.accordionContentPara}>{accordionContentData}</p>
    </div>
  );
}

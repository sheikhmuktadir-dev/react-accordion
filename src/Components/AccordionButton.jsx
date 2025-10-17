import Style from "./faq.module.css";
import { FaChevronUp } from "react-icons/fa6";
import { FaChevronDown } from "react-icons/fa6";

export default function AccordionButton({
  accordionButtonData = "Plz Pass Currect Button Data",
  accordionCheck = null,
  accordion,
  setAccordion,
}) {
  // fallback: no id or name etc provided
  if (accordionCheck === null) return null;

  function accordionClicked(id) {
    setAccordion((prevId) => (prevId === id ? null : id));
  }

  return (
    <button
      className={Style.accordionButton}
      onClick={() => accordionClicked(accordionCheck)}
    >
      <span>{accordionButtonData}</span>
      <span>
        {accordion === accordionCheck ? <FaChevronUp /> : <FaChevronDown />}
      </span>
    </button>
  );
}

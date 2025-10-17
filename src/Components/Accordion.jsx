import { useState } from "react";
import AccordionButton from "./AccordionButton";
import AccordionContent from "./AccordionContent";
import Style from "./faq.module.css";

export default function Accordion({ accordionData = [] }) {
  const [accordion, setAccordion] = useState(null);

  // fallback: empty accordion array
  if (!accordionData?.length) return <p>No Data Found</p>;

  return (
    <div className={Style.accordionMain}>
      {accordionData.map((accordionItems) => {
        return (
          // accordion item start
          <div className={Style.accordionItem} key={accordionItems.id}>
            {/* accordion button */}
            <AccordionButton
              // accordion button qustions or data
              accordionButtonData={accordionItems.question}
              // accordion check by id or name etc here i'm using (id)
              accordionCheck={accordionItems.id}
              accordion={accordion}
              setAccordion={setAccordion}
            />

            {/* accordion content */}
            <AccordionContent
              // accordion content or content data
              accordionContentData={accordionItems.answer}
              // accordion check by id or name etc here i'm using (id)
              accordionCheck={accordionItems.id}
              accordion={accordion}
            />
          </div>
          // accordion item end
        );
      })}
    </div>
  );
}

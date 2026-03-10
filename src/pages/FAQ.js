import { useState } from "react";
import "./FAQ.css";

function FAQ() {

  const [activeIndex, setActiveIndex] = useState(null);

  const faqData = [
    {
      question: "What payment methods do you accept?",
      answer: "We accept UPI, Credit Cards, Debit Cards, Net Banking and Cash on Delivery."
    },
    {
      question: "How long does delivery take?",
      answer: "Orders are usually delivered within 3–5 working days depending on your location."
    },
    {
      question: "Can I track my order?",
      answer: "Yes. You can track your order from the Track Order page using your order ID."
    },
    {
      question: "Are your products organic?",
      answer: "Yes. All our products like millets, honey, ghee and oils are 100% natural and organic."
    },
    {
      question: "Do you offer returns?",
      answer: "Yes. If the product is damaged or incorrect, you can request a return within 48 hours."
    },{
    question: "Do you deliver across India?",
    answer: "Yes, we deliver our products across most locations in India."
  },
  {
    question: "How can I contact customer support?",
    answer: "You can contact us through the Contact page or email our support team."
  },
  {
    question: "Can I place bulk orders?",
    answer: "Yes, we accept bulk orders for households and businesses."
  },
  {
    question: "Do you offer discounts or offers?",
    answer: "Yes, we provide seasonal discounts and special offers on selected products."
  }
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="faq-container">

      <h1>Frequently Asked Questions</h1>

      <div className="faq-box">

        {faqData.map((faq, index) => (
          <div key={index} className="faq-item">

            <div
              className="faq-question"
              onClick={() => toggleFAQ(index)}
            >
              {faq.question}
              <span>{activeIndex === index ? "-" : "+"}</span>
            </div>

            {activeIndex === index && (
              <div className="faq-answer">
                {faq.answer}
              </div>
            )}

          </div>
        ))}

      </div>

    </div>
  );
}

export default FAQ;
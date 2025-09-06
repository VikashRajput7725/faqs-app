import { useState } from "react";
import "./index.css";

const faqsList = [
  {
    id: 0,
    questionText: "What is IRC?",
    answerText:
      "IRC is an Industry Ready Certification that represents your readiness for a job with the necessary skills.",
  },
  {
    id: 1,
    questionText: "What is the medium of instruction?",
    answerText:
      "The courses would be delivered in English and Telugu. The program will be available in more vernacular languages soon.",
  },
  {
    id: 2,
    questionText:
      "Is there an EMI option to pay the fee for CCBP Tech 4.0 Intensive?",
    answerText:
      "Yes, EMI support is available for credit cards. Please select EMI option while making payment for more information.",
  },
  {
    id: 3,
    questionText: "How will my doubts be cleared? What is the mechanism?",
    answerText:
      "You can ask your doubts in the discussions section and course mentor will answer them. You can also see the doubts asked by other students.",
  },
];

function App() {
  const [activeFaqId, setActiveFaqId] = useState(null);

  const toggleFaq = (id) => {
    setActiveFaqId((prevId) => (prevId === id ? null : id));
  };

  return (
    <div className="app-container">
      <div className="faqs-container">
        <h1 className="faqs-heading">FAQs</h1>
        <ul className="faqs-list-container">
          {faqsList.map((eachFaq) => (
            <li className="faqs-list-item" key={eachFaq.id}>
              <div className="faqs-question-container">
                <h1 className="faqs-question-text">{eachFaq.questionText}</h1>
                <button
                  className="faqs-button"
                  onClick={() => toggleFaq(eachFaq.id)}
                >
                  {activeFaqId === eachFaq.id ? (
                    <img
                      src="https://assets.ccbp.in/frontend/react-js/faqs-minus-icon-img.png"
                      alt="minus"
                      className="faqs-icon"
                    />
                  ) : (
                    <img
                      src="https://assets.ccbp.in/frontend/react-js/faqs-plus-icon-img.png"
                      alt="plus"
                      className="faqs-icon"
                    />
                  )}
                </button>
              </div>
              {activeFaqId === eachFaq.id && (
                <p className="faqs-answer-text">{eachFaq.answerText}</p>
              )}
              <hr className="faqs-hr-line" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;

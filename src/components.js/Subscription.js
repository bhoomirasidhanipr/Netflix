import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Subscription() {
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState(
    localStorage.getItem("subscriptionPlan") || "Premium"
  );
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [message, setMessage] = useState("");

  const plans = [
    { name: "Basic", price: "$9.99", features: ["1 screen", "SD quality"] },
    { name: "Standard", price: "$15.49", features: ["2 screens", "HD quality"] },
    { name: "Premium", price: "$19.99", features: ["4 screens", "Ultra HD quality"] },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!cardName || !cardNumber || !expiry || !cvv) {
      setMessage("Please fill in all payment details.");
      return;
    }

    const cleanedCardNumber = cardNumber.replace(/\s+/g, "");
    if (!/^\d{16}$/.test(cleanedCardNumber)) {
      setMessage("Card number must be exactly 16 digits.");
      return;
    }

    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) {
      setMessage("Expiry must use MM/YY format.");
      return;
    }

    if (!/^\d{3,4}$/.test(cvv)) {
      setMessage("CVV must be 3 or 4 digits.");
      return;
    }

    localStorage.setItem("subscriptionPlan", selectedPlan);
    setMessage(`Subscription successful for the ${selectedPlan} plan!`);

    setTimeout(() => {
      navigate("/home");
    }, 1000);
  };

  return (
    <div className="subscription-page">
      <div className="subscription-container">
        <h2>Choose Your Plan</h2>
        <div className="plan-cards">
          {plans.map((plan) => (
            <button
              key={plan.name}
              className={`plan-card ${selectedPlan === plan.name ? "active" : ""}`}
              onClick={() => setSelectedPlan(plan.name)}
              type="button"
            >
              <h3>{plan.name}</h3>
              <p className="plan-price">{plan.price}/mo</p>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </button>
          ))}
        </div>

        <form className="payment-form" onSubmit={handleSubmit}>
          <h3>Payment Details</h3>
          {message && (
            <p className={message.includes("successful") ? "success-message" : "error-message"}>
              {message}
            </p>
          )}
          <input
            type="text"
            placeholder="Name on card"
            value={cardName}
            onChange={(e) => setCardName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Card number"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
          />
          <div className="payment-row">
            <input
              type="text"
              placeholder="MM/YY"
              value={expiry}
              onChange={(e) => setExpiry(e.target.value)}
            />
            <input
              type="password"
              placeholder="CVV"
              value={cvv}
              onChange={(e) => setCvv(e.target.value)}
            />
          </div>
          <button type="submit" className="pay-btn">
            Subscribe to {selectedPlan}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Subscription;

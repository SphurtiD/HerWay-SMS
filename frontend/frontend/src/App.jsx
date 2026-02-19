function App() {
  const sendSMS = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/test-sms");
      const data = await res.json();
      alert("SMS sent successfully!");
      console.log(data);
    } catch (err) {
      alert("Failed to send SMS");
      console.error(err);
    }
  };

  return (
    <div style={{ padding: "40px", fontFamily: "sans-serif" }}>
      <h2>📩 SMS Demo (React + FastAPI + Twilio)</h2>
      <p>This button triggers an emergency SMS from the backend.</p>

      <button
        onClick={sendSMS}
        style={{
          padding: "12px 20px",
          fontSize: "16px",
          cursor: "pointer"
        }}
      >
        Send Test SMS
      </button>
    </div>
  );
}

export default App;

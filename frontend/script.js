async function sendMessage() {
  const salary   = document.getElementById("salary").value;
  const expenses = document.getElementById("expenses").value;
  const chat     = document.getElementById("chat");

  if (!salary || !expenses) {
    showToast("Please enter both Salary and Expenses.");
    return;
  }

  // User bubble
  chat.innerHTML += `
    <div class="msg-user">
      <span style="opacity:0.6;font-size:0.75rem;letter-spacing:0.1em;text-transform:uppercase;">You</span><br>
      💼 Salary: <strong>₹${Number(salary).toLocaleString("en-IN")}</strong>
      &nbsp;|&nbsp;
      💸 Expenses: <strong>₹${Number(expenses).toLocaleString("en-IN")}</strong>
    </div>
  `;
  chat.scrollTop = chat.scrollHeight;

  // Typing indicator
  const typingId = "typing-" + Date.now();
  chat.innerHTML += `
    <div class="msg-ai" id="${typingId}" style="opacity:0.6;">
      <span class="typing-dots">Sanchay AI is thinking
        <span>.</span><span>.</span><span>.</span>
      </span>
    </div>
  `;
  chat.scrollTop = chat.scrollHeight;

  try {
    const res = await fetch("http://127.0.0.1:8000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        user_id:  "user1",
        salary:   Number(salary),
        expenses: Number(expenses)
      })
    });

    const data = await res.json();
    document.getElementById(typingId)?.remove();

    const savings = Number(data.savings).toLocaleString("en-IN");
    const sip     = Number(data.sip).toLocaleString("en-IN");
    const ef      = Number(data.emergency_fund).toLocaleString("en-IN");
    const score   = data.score;

    const scoreColor = score >= 8 ? "#4ade80"
                     : score >= 5 ? "#f5c842"
                     : "#f87171";

    chat.innerHTML += `
      <div class="msg-ai">
        <span style="opacity:0.6;font-size:0.75rem;letter-spacing:0.1em;text-transform:uppercase;color:var(--gold);">Sanchay AI</span>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:0.7rem;margin:0.9rem 0;">

          <div style="background:rgba(0,229,255,0.07);border:1px solid rgba(0,229,255,0.2);border-radius:10px;padding:0.7rem 0.9rem;">
            <div style="font-size:0.65rem;letter-spacing:0.15em;text-transform:uppercase;color:var(--cyan);margin-bottom:0.2rem;">💵 Savings</div>
            <div style="font-size:1.1rem;font-weight:700;">₹${savings}</div>
          </div>

          <div style="background:rgba(0,229,255,0.07);border:1px solid rgba(0,229,255,0.2);border-radius:10px;padding:0.7rem 0.9rem;">
            <div style="font-size:0.65rem;letter-spacing:0.15em;text-transform:uppercase;color:var(--cyan);margin-bottom:0.2rem;">📈 SIP</div>
            <div style="font-size:1.1rem;font-weight:700;">₹${sip}</div>
          </div>

          <div style="background:rgba(0,229,255,0.07);border:1px solid rgba(0,229,255,0.2);border-radius:10px;padding:0.7rem 0.9rem;">
            <div style="font-size:0.65rem;letter-spacing:0.15em;text-transform:uppercase;color:var(--cyan);margin-bottom:0.2rem;">🛟 Emergency</div>
            <div style="font-size:1.1rem;font-weight:700;">₹${ef}</div>
          </div>

          <div style="background:rgba(245,200,66,0.07);border:1px solid rgba(245,200,66,0.25);border-radius:10px;padding:0.7rem 0.9rem;">
            <div style="font-size:0.65rem;letter-spacing:0.15em;text-transform:uppercase;color:var(--gold);margin-bottom:0.4rem;">⭐ Score</div>
            <div style="font-size:1.1rem;font-weight:700;color:${scoreColor}">${score} / 10</div>
            <div style="margin-top:0.4rem;height:4px;background:rgba(255,255,255,0.1);border-radius:4px;overflow:hidden;">
              <div style="height:100%;width:${score * 10}%;background:${scoreColor};border-radius:4px;"></div>
            </div>
          </div>
        </div>

        <div style="margin-top:0.4rem;padding:0.8rem 1rem;background:rgba(255,255,255,0.03);border-left:3px solid var(--gold);border-radius:0 8px 8px 0;line-height:1.65;font-size:0.95rem;">
          🤖 ${data.advice.replace(/\n/g, "<br>")}
        </div>
      </div>
    `;

  } catch (err) {
    document.getElementById(typingId)?.remove();
    chat.innerHTML += `
      <div class="msg-ai" style="border-color:rgba(248,113,113,0.3);background:rgba(248,113,113,0.06);">
        ⚠️ Could not reach Sanchay AI. Please check the server and try again.
      </div>
    `;
    console.error(err);
  }

  chat.scrollTop = chat.scrollHeight;
}

function showToast(msg) {
  const t = document.createElement("div");
  t.textContent = msg;
  Object.assign(t.style, {
    position: "fixed", bottom: "2rem", left: "50%",
    transform: "translateX(-50%)",
    background: "rgba(245,200,66,0.15)",
    border: "1px solid rgba(245,200,66,0.4)",
    color: "#f5c842",
    padding: "0.7rem 1.4rem",
    borderRadius: "10px",
    fontFamily: "'Rajdhani', sans-serif",
    fontWeight: "600",
    fontSize: "0.9rem",
    letterSpacing: "0.05em",
    zIndex: 9999,
    backdropFilter: "blur(8px)",
    transition: "opacity 0.4s"
  });
  document.body.appendChild(t);
  setTimeout(() => { t.style.opacity = "0"; setTimeout(() => t.remove(), 400); }, 2800);
}

const style = document.createElement("style");
style.textContent = `
  .typing-dots span {
    animation: blink 1.2s infinite;
    opacity: 0;
  }
  .typing-dots span:nth-child(2) { animation-delay: 0.2s; }
  .typing-dots span:nth-child(3) { animation-delay: 0.4s; }
  @keyframes blink { 0%,80%,100%{opacity:0} 40%{opacity:1} }
`;
document.head.appendChild(style);

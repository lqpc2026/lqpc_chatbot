/* La Quinta Property Concierge — chat widget. Add to the site with one script tag (see README). */
(function () {
  if (window.__lqpcChat) return;
  window.__lqpcChat = true;

  var script = document.currentScript;
  var ENDPOINT = (script && script.src ? new URL(script.src).origin : "") + "/api/chat";
  var PHONE = "(442) 282-7232";
  var GREETING =
    "Hi! I'm the LQPC virtual assistant (an AI). Ask me about our home watch services, pricing, or the communities we serve. For anything specific to your home, we're a call or text away at " + PHONE + ".";
  var CHIPS = ["What does it cost?", "Which communities do you serve?", "What do you check?"];

  var css = [
    ".lqpc-btn{position:fixed;right:20px;bottom:20px;z-index:2147483000;width:60px;height:60px;border-radius:50%;border:2px solid #D4943A;background:#1C2B3A;color:#D4943A;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.3);display:flex;align-items:center;justify-content:center;transition:transform .15s}",
    ".lqpc-btn:hover{transform:scale(1.06)}",
    ".lqpc-btn svg{width:28px;height:28px}",
    ".lqpc-panel{position:fixed;right:20px;bottom:92px;z-index:2147483000;width:370px;max-width:calc(100vw - 24px);height:520px;max-height:calc(100vh - 120px);background:#FAF7F2;border-radius:8px;box-shadow:0 12px 40px rgba(0,0,0,.35);display:none;flex-direction:column;overflow:hidden;font-family:'Jost',-apple-system,Segoe UI,sans-serif;border:1px solid rgba(201,185,154,.6)}",
    ".lqpc-panel.lqpc-open{display:flex}",
    ".lqpc-head{background:#1C2B3A;color:#fff;padding:14px 16px;border-bottom:2px solid #D4943A;display:flex;align-items:center;justify-content:space-between}",
    ".lqpc-title{font-family:'Cormorant Garamond',Georgia,serif;font-size:19px;line-height:1.1}",
    ".lqpc-sub{font-size:11px;color:#E8B86D;letter-spacing:.08em;text-transform:uppercase;margin-top:3px}",
    ".lqpc-x{background:none;border:0;color:#fff;font-size:24px;line-height:1;cursor:pointer;padding:4px 8px}",
    ".lqpc-log{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px}",
    ".lqpc-msg{max-width:86%;padding:10px 13px;border-radius:12px;font-size:14px;line-height:1.5;white-space:pre-wrap;word-wrap:break-word}",
    ".lqpc-bot{background:#fff;color:#1A1410;border:1px solid rgba(201,185,154,.5);align-self:flex-start;border-bottom-left-radius:3px}",
    ".lqpc-user{background:#1C2B3A;color:#fff;align-self:flex-end;border-bottom-right-radius:3px}",
    ".lqpc-msg a{color:#B85C38;text-decoration:underline}",
    ".lqpc-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:2px}",
    ".lqpc-chip{background:#fff;border:1px solid #D4943A;color:#1C2B3A;border-radius:16px;padding:6px 12px;font-size:12.5px;cursor:pointer;font-family:inherit}",
    ".lqpc-chip:hover{background:#F5E6CC}",
    ".lqpc-typing{color:#7A7268;font-style:italic}",
    ".lqpc-form{display:flex;gap:8px;padding:10px;border-top:1px solid rgba(201,185,154,.5);background:#fff}",
    ".lqpc-input{flex:1;border:1px solid #C9B99A;border-radius:20px;padding:9px 14px;font-size:14px;font-family:inherit;outline:none;min-width:0}",
    ".lqpc-input:focus{border-color:#D4943A}",
    ".lqpc-send{background:#D4943A;color:#1C2B3A;border:0;border-radius:20px;padding:0 16px;font-weight:600;font-size:13px;cursor:pointer;font-family:inherit}",
    ".lqpc-send:disabled{opacity:.5;cursor:default}",
    ".lqpc-foot{font-size:11px;color:#7A7268;text-align:center;padding:0 10px 8px;background:#fff}",
    "@media(max-width:480px){.lqpc-panel{right:8px;left:8px;width:auto;bottom:84px;height:calc(100vh - 110px)}.lqpc-btn{right:12px;bottom:12px}}"
  ].join("");
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  var btn = el("button", "lqpc-btn");
  btn.setAttribute("aria-label", "Open chat with La Quinta Property Concierge");
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>';

  var panel = el("div", "lqpc-panel");
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "Chat with La Quinta Property Concierge");

  var head = el("div", "lqpc-head");
  var ht = el("div");
  ht.appendChild(el("div", "lqpc-title", "La Quinta Property Concierge"));
  ht.appendChild(el("div", "lqpc-sub", "Virtual assistant"));
  var close = el("button", "lqpc-x", "×");
  close.setAttribute("aria-label", "Close chat");
  head.appendChild(ht);
  head.appendChild(close);

  var log = el("div", "lqpc-log");
  log.setAttribute("aria-live", "polite");

  var form = el("form", "lqpc-form");
  var input = el("input", "lqpc-input");
  input.type = "text";
  input.placeholder = "Ask a question…";
  input.maxLength = 500;
  input.setAttribute("aria-label", "Type your question");
  var send = el("button", "lqpc-send", "Send");
  send.type = "submit";
  form.appendChild(input);
  form.appendChild(send);

  var foot = el("div", "lqpc-foot", "AI assistant · may make mistakes · Please don’t share personal details here");

  panel.appendChild(head);
  panel.appendChild(log);
  panel.appendChild(form);
  panel.appendChild(foot);
  document.body.appendChild(btn);
  document.body.appendChild(panel);

  var history = [];
  var busy = false;
  var started = false;

  // Turn URLs and the phone number into safe clickable links (built with DOM nodes, never innerHTML).
  function render(container, text) {
    var re = /(https?:\/\/[^\s)]+[^\s).,;!?]|\(442\)\s?282-7232|info@laquintapropertyconcierge\.com)/g;
    var last = 0, m;
    while ((m = re.exec(text))) {
      if (m.index > last) container.appendChild(document.createTextNode(text.slice(last, m.index)));
      var a = document.createElement("a");
      var t = m[0];
      if (t.charAt(0) === "(") a.href = "tel:+14422827232";
      else if (t.indexOf("@") > -1) a.href = "mailto:" + t;
      else { a.href = t; a.target = "_blank"; a.rel = "noopener"; }
      a.textContent = t;
      container.appendChild(a);
      last = m.index + t.length;
    }
    if (last < text.length) container.appendChild(document.createTextNode(text.slice(last)));
  }

  function add(role, text) {
    var d = el("div", "lqpc-msg " + (role === "user" ? "lqpc-user" : "lqpc-bot"));
    if (role === "user") d.textContent = text; else render(d, text);
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }

  function ask(text) {
    if (busy || !text) return;
    busy = true;
    send.disabled = true;
    var chips = log.querySelector(".lqpc-chips");
    if (chips) chips.remove();
    add("user", text);
    history.push({ role: "user", content: text });
    var typing = add("bot", "Typing…");
    typing.classList.add("lqpc-typing");

    fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: history.slice(-12) })
    })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var reply = (d && d.reply) || "Sorry, something went wrong. Please call or text " + PHONE + ".";
        typing.remove();
        add("bot", reply);
        history.push({ role: "assistant", content: reply });
      })
      .catch(function () {
        typing.remove();
        add("bot", "Sorry, I couldn't connect. Please call or text us at " + PHONE + ".");
        history.pop();
      })
      .then(function () { busy = false; send.disabled = false; input.focus(); });
  }

  function open() {
    panel.classList.add("lqpc-open");
    btn.style.display = "none";
    if (!started) {
      started = true;
      add("bot", GREETING);
      var wrap = el("div", "lqpc-chips");
      CHIPS.forEach(function (c) {
        var b = el("button", "lqpc-chip", c);
        b.type = "button";
        b.addEventListener("click", function () { ask(c); });
        wrap.appendChild(b);
      });
      log.appendChild(wrap);
    }
    input.focus();
  }
  function shut() { panel.classList.remove("lqpc-open"); btn.style.display = "flex"; btn.focus(); }

  btn.addEventListener("click", open);
  // Any link/button with data-lqpc-chat opens the chat (e.g. <a href="#contact" data-lqpc-chat>Want a quick answer?</a>)
  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest("[data-lqpc-chat]") : null;
    if (t) { e.preventDefault(); open(); }
  });
  window.LQPCChat = { open: open, close: shut };
  close.addEventListener("click", shut);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && panel.classList.contains("lqpc-open")) shut(); });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var t = input.value.trim();
    if (!t) return;
    input.value = "";
    ask(t);
  });
})();

(() => {
  "use strict";
  const $ = selector => document.querySelector(selector);
  const links = [...document.querySelectorAll("nav a")];
  const format = (n, digits = 3) => n.toLocaleString("fr-FR", { maximumFractionDigits: digits });
  const key = "maths-logarithme-v1";
  let saved = { done: {}, cards: {} };
  try { const data = JSON.parse(localStorage.getItem(key)); if (data?.done && data?.cards) saved = data; } catch {}
  function save() { try { localStorage.setItem(key, JSON.stringify(saved)); } catch {} }
  function shuffled(items) {
    const result = items.slice();
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function route() {
    const dest = links.find(a => a.hash === location.hash)?.hash || "#cours";
    for (const a of links) {
      const active = a.hash === dest;
      $(a.hash).hidden = !active;
      if (active) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    }
    if (dest === "#cours") drawGraph();
  }

  // Repère affine en pixels CSS ; le canevas conserve la résolution du dispositif.
  function drawGraph() {
    const canvas = $("#graph"), w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);
    const css = getComputedStyle(document.documentElement);
    const color = name => css.getPropertyValue(name).trim();
    const ink = color("--ink"), grid = color("--line"), red = color("--accent");
    const X = x => 32 + x * (w - 56) / 4.65;
    const Y = y => 14 + (1.8 - y) * (h - 35) / 4.9;
    function line(x1, y1, x2, y2, stroke) {
      ctx.strokeStyle = stroke;
      ctx.beginPath(); ctx.moveTo(X(x1), Y(y1)); ctx.lineTo(X(x2), Y(y2)); ctx.stroke();
    }
    ctx.font = "12px sans-serif"; ctx.fillStyle = ink;
    for (let x = 1; x <= 4; x++) {
      line(x, -3.1, x, 1.8, grid); ctx.fillText(String(x), X(x) - 4, Y(0) + 15);
    }
    for (let y = -3; y <= 1; y++) {
      line(0, y, 4.65, y, grid); ctx.fillText(String(y), 8, Y(y) + 4);
    }
    line(0, -3.1, 0, 1.8, ink); line(0, 0, 4.65, 0, ink);
    ctx.fillText("x", w - 15, Y(0) - 6); ctx.fillText("y", X(0) + 6, 12);
    const a = Number($("#abscisse").value), b = Math.log(a);
    ctx.save(); ctx.beginPath(); ctx.rect(X(0), Y(1.8), X(4.65) - X(0), Y(-3.1) - Y(1.8)); ctx.clip();
    if ($("#tangente").checked) {
      ctx.setLineDash([6, 4]); line(0, b - 1, 4.65, b + (4.65 - a) / a, ink); ctx.setLineDash([]);
    }
    ctx.lineWidth = 2.5; ctx.strokeStyle = red; ctx.beginPath();
    for (let i = 1; i <= 500; i++) {
      const x = 4.65 * i / 500;
      if (i === 1) ctx.moveTo(X(x), Y(Math.log(x))); else ctx.lineTo(X(x), Y(Math.log(x)));
    }
    ctx.stroke(); ctx.restore();
    ctx.fillStyle = red; ctx.beginPath(); ctx.arc(X(a), Y(b), 5, 0, 2 * Math.PI); ctx.fill();
    $("#coords").textContent = "x = " + format(a) + " · ln(x) ≈ " + format(b);
    $("#slope").hidden = !$("#tangente").checked;
    $("#slope").textContent = "Pente de la tangente : 1/x ≈ " + format(1 / a);
  }
  $("#abscisse").oninput = $("#tangente").onchange = drawGraph;
  new ResizeObserver(drawGraph).observe($("#graph"));
  new MutationObserver(drawGraph).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  function product() {
    const a = Number($("#factor-a").value), b = Number($("#factor-b").value);
    $("#product").innerHTML = `a = ${format(a)} · b = ${format(b)}<br>
      ln(${format(a)} × ${format(b)}) = ln(${format(a * b, 4)}) ≈ ${format(Math.log(a * b), 4)}<br>
      ln(${format(a)}) + ln(${format(b)}) ≈ ${format(Math.log(a) + Math.log(b), 4)}`;
  }
  $("#factor-a").oninput = $("#factor-b").oninput = product;
  let left = 1, right = 2;
  function bracket() {
    const mid = (left + right) / 2, value = mid + Math.log(mid) - 2;
    const done = right - left < 0.001;
    $("#bracket").innerHTML = `<p><b>${format(left, 10)} &lt; α &lt; ${format(right, 10)}</b></p>
      ${done ? "<p>Tu as encadré la solution à moins d’un millième près.</p>" :
        `<p>Le milieu vaut ${format(mid, 10)}. Son image f(m) vaut environ ${format(value, 7)}. Quelle moitié gardes-tu ?</p>
         <div class="actions"><button data-side="left">[a ; m] · Gauche</button><button data-side="right">[m ; b] · Droite</button></div>`}
      <p class="feedback" id="bisect-feedback" role="status" hidden></p><button id="restart-bisect">Recommencer</button>`;
    $("#bracket").onclick = e => {
      if (e.target.id === "restart-bisect") { left = 1; right = 2; bracket(); return; }
      const side = e.target.dataset.side;
      if (!side) return;
      if (side === (value > 0 ? "left" : "right")) {
        if (value > 0) right = mid; else left = mid;
        bracket();
      } else {
        const feedback = $("#bisect-feedback"); feedback.hidden = false;
        feedback.textContent = value > 0 ? "f(m) > 0. Cherche le zéro entre a, où f est négative, et m." : "f(m) < 0. Cherche le zéro entre m et b, où f est positive.";
      }
    };
  }

  for (const field of document.querySelectorAll("[data-topic]")) {
    field.add(new Option("Toutes les notions", ""));
    for (const [id, label] of Object.entries(notions)) field.add(new Option(label, id));
  }
  function filtered(items, section) {
    const topic = $(`[data-topic="${section}"]`).value;
    return items.filter(item => !topic || item.t === topic);
  }
  $("#level").add(new Option("Tous les niveaux", ""));
  niveaux.forEach((v, i) => $("#level").add(new Option(v, i)));

  function exerciseCount(total, done) {
    return total + (total === 1 ? " exercice" : " exercices") + " · " + done + (done > 1 ? " réussis" : " réussi");
  }
  function showExercises() {
    const level = $("#level").value;
    const items = filtered(exercices, "exercices").filter(x => level === "" || x.n === Number(level));
    $("#exercise-count").textContent = items.length ? exerciseCount(items.length, items.filter(x => saved.done[x.id]).length) : "Aucun exercice pour cette combinaison. Change de notion ou de niveau.";
    $("#exercise-list").innerHTML = items.map(x => `<details class="exercise" data-id="${x.id}">
      <summary><strong>${x.titre}</strong> <span class="level">${niveaux[x.n]} · ${notions[x.t]}</span></summary>
      <div><p>${x.enonce}</p>${x.etapes ? `<ol>${x.etapes.map(step => `<li>${step}</li>`).join("")}</ol>` : ""}
        ${x.test ? `<form><label>${x.test[0]} <input type="text" inputmode="decimal" autocomplete="off" required></label><button>Vérifier</button><output role="status"></output></form>` : ""}
        <details><summary>Indice</summary><div>${x.indice}</div></details>
        <details><summary>Correction détaillée</summary><div><ol>${x.corr.map(step => `<li>${step}</li>`).join("")}</ol></div></details>
        <label class="inline"><input type="checkbox" data-done ${saved.done[x.id] ? "checked" : ""}> J’ai réussi cet exercice</label>
      </div></details>`).join("");
  }
  $("#exercise-list").onsubmit = e => {
    e.preventDefault();
    const form = e.target, ex = exercices.find(x => x.id === form.closest(".exercise").dataset.id);
    const raw = form.querySelector("input").value.trim().replace("−", "-").replace(",", ".");
    const value = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw) ? Number(raw) : NaN;
    form.querySelector("output").textContent = !Number.isFinite(value) ? "Saisis un nombre en écriture décimale." :
      Math.abs(value - ex.test[1]) < 1e-9 ? "Correct. Vérifie aussi ta justification avec le corrigé." : "À reprendre. L’indice peut t’aider pour cette étape.";
  };
  $("#exercise-list").onchange = e => {
    if (!e.target.matches("[data-done]")) return;
    saved.done[e.target.closest(".exercise").dataset.id] = e.target.checked; save();
    const boxes = [...document.querySelectorAll("[data-done]")];
    $("#exercise-count").textContent = exerciseCount(boxes.length, boxes.filter(b => b.checked).length);
  };
  $('[data-topic="exercices"]').onchange = $("#level").onchange = showExercises;

  let series = [], missed = [], position = 0;
  const quiz = $("#quiz-stage");
  function quizMenu() {
    const n = Math.min(8, filtered(questions, "quiz").length);
    quiz.innerHTML = `<p>Une série de ${n} questions avec une explication après chaque réponse.</p><button class="primary">Commencer le quiz</button>`;
    quiz.querySelector("button").onclick = () => startQuiz(shuffled(filtered(questions, "quiz")).slice(0, n));
  }
  function startQuiz(items) { series = items; missed = []; position = 0; quizQuestion(); }
  function quizQuestion() {
    const q = series[position];
    quiz.innerHTML = `<div class="count">Question ${position + 1} sur ${series.length} · ${notions[q.t]}</div><h3>${q.q}</h3>
      <div class="answers"></div><div class="result"></div>`;
    for (const option of shuffled(q.choix)) {
      const btn = document.createElement("button"); btn.textContent = option;
      btn.onclick = () => {
        for (const b of quiz.querySelectorAll(".answers button")) b.disabled = true;
        const correct = option === q.choix[0]; if (!correct) missed.push(q);
        quiz.querySelector(".result").innerHTML = `<p class="feedback"><b>${correct ? "Bonne réponse." : "Réponse attendue : " + q.choix[0] + "."}</b> ${q.exp}</p>
          <button class="primary">${position + 1 === series.length ? "Voir le bilan" : "Question suivante →"}</button>`;
        quiz.querySelector(".result button").onclick = () => { position++; if (position === series.length) quizEnd(); else quizQuestion(); };
      };
      quiz.querySelector(".answers").append(btn);
    }
  }
  function quizEnd() {
    quiz.innerHTML = `<h3>Résultat : ${series.length - missed.length} / ${series.length}</h3>
      <div class="actions">${missed.length ? '<button id="retry">Refaire mes erreurs</button>' : ""}<button id="new-series">Nouvelle série</button></div>`;
    if (missed.length) $("#retry").onclick = () => startQuiz(missed.slice());
    $("#new-series").onclick = quizMenu;
  }
  $('[data-topic="quiz"]').onchange = quizMenu;

  let deck = [], cardIndex = 0;
  function resetDeck() {
    const status = $("#card-status").value;
    deck = filtered(questions, "flashcards").filter(q => !status || saved.cards[q.id] === status);
    cardIndex = 0; showCard();
  }
  function showCard() {
    const stage = $("#card-stage"), q = deck[cardIndex];
    if (!q) {
      stage.innerHTML = deck.length ? '<h3>Paquet terminé</h3><button>Reprendre les cartes sélectionnées</button>' : "<p>Aucune carte pour ces filtres. Change de notion ou de statut.</p>";
      if (deck.length) stage.querySelector("button").onclick = resetDeck;
      return;
    }
    stage.innerHTML = `<div class="count">Carte ${cardIndex + 1} sur ${deck.length} · ${notions[q.t]}</div>
      <h3>${q.q}</h3><button id="flip">Retourner la carte</button>
      <div id="card-answer" hidden><p class="formula">${q.choix[0]}</p><p>${q.exp}</p><div class="actions"><button data-rate="again">À revoir</button><button data-rate="known">Acquise</button></div></div>`;
    $("#flip").onclick = () => { $("#flip").hidden = true; $("#card-answer").hidden = false; stage.querySelector("[data-rate]").focus(); };
    stage.querySelectorAll("[data-rate]").forEach(b => b.onclick = () => {
      saved.cards[q.id] = b.dataset.rate; save(); cardIndex++; showCard();
    });
  }
  $('[data-topic="flashcards"]').onchange = $("#card-status").onchange = resetDeck;

  function traps() {
    const list = filtered(distinctions, "distinctions");
    $("#trap-list").innerHTML = list.map((item, i) => `<article class="panel"><div class="count">${notions[item.t]}</div><h3>${item.q}</h3>
      <div class="actions"><button data-verdict="true" data-i="${i}">Vrai</button><button data-verdict="false" data-i="${i}">Faux</button></div><p role="status" hidden></p></article>`).join("");
    $("#trap-list").onclick = e => {
      const b = e.target.closest("[data-verdict]"); if (!b) return;
      const item = list[Number(b.dataset.i)], box = b.closest("article"), p = box.querySelector("p");
      p.className = "feedback"; p.hidden = false;
      p.textContent = ((b.dataset.verdict === "true") === item.vrai ? "Correct. " : (item.vrai ? "C’est vrai. " : "C’est faux. ")) + item.raison;
      box.querySelectorAll("button").forEach(button => button.disabled = true);
    };
  }
  $('[data-topic="distinctions"]').onchange = traps;
  window.addEventListener("hashchange", route);
  product(); bracket(); showExercises(); quizMenu(); resetDeck(); traps(); route();
})();

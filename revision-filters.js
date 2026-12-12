// Les identifiants des exercices restent ceux utilisés par la progression locale.
function createTopicIndex() {
  const index = new Map();
  const crossTopic = new Set();
  return {
    add(topic, ...keys) {
      for (const key of keys) {
        if (!index.has(key)) index.set(key, new Set());
        index.get(key).add(topic);
      }
    },
    requireAll(...keys) { keys.forEach(key => crossTopic.add(key)); },
    matches(key, selected) {
      const topics = index.get(key);
      if (!topics) return false;
      const matchesTopic = id => selected.has(id);
      return crossTopic.has(key) ? [...topics].every(matchesTopic) : [...topics].some(matchesTopic);
    }
  };
}

function createRevisionFilter({ groups, topics, index, history, theme }, escape) {
  let group = "", topic = "";
  const themes = [
    ["faire-la-guerre-faire-la-paix.html", "Faire la guerre, faire la paix"],
    ["identifier-proteger-valoriser-patrimoine.html", "Identifier, protéger et valoriser le patrimoine"]
  ];
  function options(entries, current) {
    return entries.map(([id, label]) =>
      `<option value="${escape(id)}"${id === current ? " selected" : ""}>${escape(label)}</option>`
    ).join("");
  }
  function select(name, label, entries, current) {
    return `<label>${label}<select data-revision="${name}">${options(entries, current)}</select></label>`;
  }
  function visibleTopics() { return topics.filter(t => !group || t.group === group); }
  return {
    reset() { group = ""; topic = ""; },
    matches(key) {
      if (!group && !topic) return true;
      const selected = topic ? [topic] : visibleTopics().map(t => t.id);
      return index.matches(key, new Set(selected));
    },
    controls() {
      const first = history ? "Chapitre" : "Axe";
      const second = history ? "Thème du chapitre" : "Jalon ou partie du cours";
      return `<div class="revision-filters">
        ${history ? "" : select("theme", "Thème", themes, theme)}
        ${select("group", first, [["", history ? "Tous les chapitres" : "Tout le thème"], ...groups], group)}
        ${select("topic", second, [["", history ? "Tous les thèmes" : "Tout le cours"], ...visibleTopics().map(t => [t.id, t.label])], topic)}
      </div>`;
    },
    bind(root, redraw) {
      root.querySelectorAll("select[data-revision]").forEach(el => {
        el.onchange = () => {
          const field = el.dataset.revision;
          if (field === "theme") { location.href = el.value + location.hash; return; }
          if (field === "group") { group = el.value; topic = ""; }
          if (field === "topic") topic = el.value;
          redraw();
          root.querySelector(`[data-revision="${field}"]`)?.focus({ preventScroll: true });
        };
      });
    }
  };
}

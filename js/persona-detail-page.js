(() => {
  const scriptUrl = document.currentScript.src;
  const root = new URL("../data/", scriptUrl);
  const imageRoot = new URL("../images/", scriptUrl);
  const nameHeading = document.getElementById("persona-name");
  const status = document.getElementById("persona-detail-status");
  const content = document.getElementById("persona-detail-content");
  const affinityNames = {
    Sla: "Slash",
    Str: "Strike",
    Pie: "Pierce",
    Fir: "Fire",
    Ice: "Ice",
    Ele: "Electric",
    Win: "Wind",
    Lig: "Light",
    Dar: "Dark",
    Alm: "Almighty",
  };

  function makeElement(tag, className = "", value = "") {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (value) element.textContent = value;
    return element;
  }

  function makeSection(title) {
    const section = makeElement("section", "persona-detail-section");
    section.append(makeElement("h2", "", title));
    return section;
  }

  function makeSourceDetails(title, value) {
    if (!value) return null;
    const details = makeElement("details", "persona-source-details");
    details.append(makeElement("summary", "", title));
    details.append(makeElement("p", "", value));
    return details;
  }

  function makePersonaReference(reference, personasBySlug) {
    const persona = personasBySlug.get(reference.slug);
    if (!persona) return makeElement("span", "", reference.name);

    const link = makeElement("a", "persona-detail-link", reference.name);
    link.href = `persona-detail.html?slug=${encodeURIComponent(persona.slug)}`;
    return link;
  }

  function renderPortrait(persona, portraitBox) {
    if (!persona.portrait) {
      portraitBox.append(makeElement("span", "persona-portrait-fallback", persona.name.slice(0, 1)));
      return;
    }

    const image = makeElement("img");
    image.src = new URL(persona.portrait, imageRoot).href;
    image.alt = persona.name;
    image.loading = "eager";
    image.decoding = "async";
    image.addEventListener("error", () => {
      portraitBox.replaceChildren(
        makeElement("span", "persona-portrait-fallback", persona.name.slice(0, 1)),
      );
    }, { once: true });
    portraitBox.append(image);
  }

  function renderHero(persona, profile) {
    const hero = makeElement("section", "persona-detail-hero");
    const portrait = makeElement("div", "persona-detail-portrait");
    renderPortrait(persona, portrait);

    const copy = makeElement("div");
    const meta = makeElement("div", "persona-detail-meta");
    meta.append(
      makeElement("span", "persona-detail-badge", profile.arcana),
      makeElement("span", "persona-detail-badge", `Level ${profile.level}`),
    );
    if (profile.inheritance) {
      meta.append(makeElement("span", "persona-detail-badge", `Inherits ${profile.inheritance}`));
    }
    copy.append(meta);
    if (profile.description) {
      copy.append(makeElement("p", "persona-detail-description", profile.description));
    }
    hero.append(portrait, copy);
    return hero;
  }

  function renderAffinities(affinities) {
    if (!affinities.length) return null;
    const section = makeSection("Affinities");
    const grid = makeElement("div", "persona-affinity-grid");
    for (const affinity of affinities) {
      const item = makeElement("div", "persona-affinity");
      item.dataset.value = affinity.value;
      item.append(
        makeElement("span", "", affinityNames[affinity.element] || affinity.element),
        makeElement("strong", "", affinity.value),
      );
      grid.append(item);
    }
    section.append(grid);
    return section;
  }

  function renderStats(stats, total) {
    const entries = Object.entries(stats);
    if (!entries.length) return null;
    const section = makeSection("Stats");
    const list = makeElement("div", "persona-stat-list");
    const maximum = Math.max(...entries.map(([, value]) => value), 1);
    for (const [label, value] of entries) {
      const row = makeElement("div", "persona-stat-row");
      const track = makeElement("div", "persona-stat-track");
      const fill = makeElement("div", "persona-stat-fill");
      fill.style.width = `${(value / maximum) * 100}%`;
      track.append(fill);
      row.append(
        makeElement("span", "", label),
        track,
        makeElement("span", "persona-stat-value", String(value)),
      );
      list.append(row);
    }
    section.append(list);
    if (Number.isFinite(total)) {
      section.append(makeElement("p", "persona-detail-total", `Total: ${total}`));
    }
    return section;
  }

  function renderSkillList(title, skills) {
    const heading = makeElement("h3", "", title);
    const list = makeElement("div", "persona-skill-list");
    for (const skill of skills) {
      const row = makeElement("div", "persona-skill-row");
      row.append(makeElement("span", "", skill.name));
      if (skill.learnedAt) row.append(makeElement("span", "", skill.learnedAt));
      list.append(row);
    }
    return { heading, list };
  }

  function renderSkills(profile) {
    const skills = Array.isArray(profile.skills) ? profile.skills : [];
    const theurgia = Array.isArray(profile.theurgia) ? profile.theurgia : [];
    const section = makeSection("Skills");
    if (!skills.length && !theurgia.length) {
      section.append(makeElement("p", "persona-detail-note", "No skill information is listed in the source."));
    } else if (skills.length) {
      const baseList = renderSkillList("Learned skills", skills);
      section.append(baseList.heading, baseList.list);
    } else {
      section.append(makeElement("p", "persona-detail-note", "No learned skills are listed in the source."));
    }
    if (theurgia.length) {
      const theurgiaList = renderSkillList("Theurgia", theurgia);
      section.append(theurgiaList.heading, theurgiaList.list);
    }
    return section;
  }

  function renderFusionRows(container, rows, personasBySlug, showArrow) {
    for (const row of rows) {
      if (!Array.isArray(row) || !row.length) continue;
      const item = makeElement("div", "persona-fusion-row");
      item.append(makePersonaReference(row[0], personasBySlug));
      for (const reference of row.slice(1)) {
        item.append(
          makeElement("span", showArrow ? "persona-fusion-arrow" : "persona-fusion-plus",
            showArrow ? "→" : "+"),
          makePersonaReference(reference, personasBySlug),
        );
      }
      container.append(item);
    }
  }

  function renderFusion(fusion, personasBySlug) {
    if (!fusion) return null;
    const section = makeSection("Fusion");
    const columns = makeElement("div", "persona-detail-columns");

    if (fusion.fusedFromCount !== null) {
      const from = makeElement("div");
      from.append(makeElement("h3", "", `Fused from ${fusion.fusedFromCount} pair${fusion.fusedFromCount === 1 ? "" : "s"}`));
      const list = makeElement("div", "persona-fusion-list");
      renderFusionRows(list, fusion.fusedFrom || [], personasBySlug, false);
      if (!list.childElementCount) {
        list.append(makeElement("p", "persona-detail-note", "No fusion pairs are listed in the source."));
      }
      from.append(list);
      columns.append(from);
    }

    if (fusion.fusesIntoCount !== null) {
      const into = makeElement("div");
      into.append(makeElement("h3", "", `Fusion results (${fusion.fusesIntoCount} total)`));
      const list = makeElement("div", "persona-fusion-list");
      renderFusionRows(list, fusion.fusesInto || [], personasBySlug, true);
      if (fusion.fusesInto.length < fusion.fusesIntoCount) {
        list.append(makeElement(
          "p",
          "persona-detail-note",
          `The source lists ${fusion.fusesInto.length} visible suggestions out of ${fusion.fusesIntoCount} total results.`,
        ));
      }
      into.append(list);
      columns.append(into);
    }
    section.append(columns);
    const sourceDetails = makeSourceDetails("Additional fusion notes from the source", fusion.text);
    if (sourceDetails) section.append(sourceDetails);
    return section;
  }

  function renderAigis(episode, sectionRoot) {
    const section = makeSection("Episode Aigis");
    const columns = makeElement("div", "persona-detail-columns");

    const statEntries = Object.entries(episode.stats || {});
    if (statEntries.length) {
      const statGroup = makeElement("div");
      statGroup.append(makeElement("h3", "", "Stats (Aigis vs Base)"));
      const list = makeElement("div", "persona-skill-list");
      for (const [label, stat] of statEntries) {
        const change = Number.isFinite(stat.change)
          ? `${stat.change > 0 ? "+" : ""}${stat.change}`
          : "";
        list.append(makeElement(
          "div",
          "persona-skill-row",
          `${label}: ${stat.value}${change ? ` (${change})` : ""}`,
        ));
      }
      statGroup.append(list);
      columns.append(statGroup);
    }

    for (const [title, key] of [
      ["New skills in Aigis", "newSkills"],
      ["Removed in Aigis", "removedSkills"],
    ]) {
      const values = episode[key] || [];
      if (!values.length) continue;
      const group = makeElement("div");
      group.append(makeElement("h3", "", title));
      const tags = makeElement("div", "persona-detail-tags");
      for (const value of values) tags.append(makeElement("span", "persona-detail-tag", value));
      group.append(tags);
      columns.append(group);
    }

    if (columns.childElementCount) section.append(columns);
    if (episode.inheritance) {
      section.append(makeElement("p", "persona-detail-note", `Inheritance: ${episode.inheritance}`));
    }
    if (Array.isArray(episode.skills) && episode.skills.length) {
      const aigisSkills = renderSkillList("Full Aigis skill list", episode.skills);
      section.append(aigisSkills.heading, aigisSkills.list);
    }
    const sourceDetails = makeSourceDetails("Additional Episode Aigis details from the source", episode.text);
    if (sourceDetails) section.append(sourceDetails);
    sectionRoot.append(section);
  }

  function renderProfile(persona, profile, personasBySlug) {
    nameHeading.textContent = profile.name;
    document.title = `${profile.name} | Wiki Persona`;
    content.replaceChildren(renderHero(persona, profile));

    const sections = [
      renderAffinities(profile.affinities || []),
      renderStats(profile.stats || {}, profile.totalStats),
      renderSkills(profile),
      renderFusion(profile.fusion, personasBySlug),
    ];
    for (const section of sections) {
      if (section) content.append(section);
    }
    if (profile.episodeAigis) renderAigis(profile.episodeAigis, content);
    if (profile.sourceUrl) {
      const source = makeElement("a", "persona-detail-link", "Data source: ibunroku");
      source.href = profile.sourceUrl;
      source.target = "_blank";
      source.rel = "noopener noreferrer";
      const sourceNote = makeElement("p", "persona-detail-note");
      sourceNote.append(source);
      content.append(sourceNote);
    }
  }

  async function loadProfile() {
    const slug = new URL(window.location.href).searchParams.get("slug");
    if (!slug) {
      status.textContent = "Select a Persona from the compendium to view its profile.";
      return;
    }

    try {
      const [personasResponse, detailsResponse] = await Promise.all([
        fetch(new URL("personas-data.json", root)),
        fetch(new URL("persona-details-data.json", root)),
      ]);
      if (!personasResponse.ok || !detailsResponse.ok) {
        throw new Error("Persona profile data could not be loaded.");
      }

      const [personaData, detailsData] = await Promise.all([
        personasResponse.json(),
        detailsResponse.json(),
      ]);
      if (!Array.isArray(personaData.personas) || !Array.isArray(detailsData.personas)) {
        throw new Error("Persona profile data has an invalid format.");
      }

      const persona = personaData.personas.find((entry) => entry.slug === slug);
      const profile = detailsData.personas.find((entry) => entry.slug === slug);
      if (!persona || !profile) {
        status.textContent = "Persona not found. Return to the compendium and choose another entry.";
        return;
      }
      if (profile.name !== persona.name || profile.arcana !== persona.arcana) {
        throw new Error("Persona profile data does not match the selected entry.");
      }

      const personasBySlug = new Map(personaData.personas.map((entry) => [entry.slug, entry]));
      renderProfile(persona, profile, personasBySlug);
      status.hidden = true;
      content.hidden = false;
    } catch (error) {
      console.error("Unable to load the selected Persona profile.", error);
      status.textContent = error instanceof Error
        ? `Unable to load this Persona profile: ${error.message}`
        : "Unable to load this Persona profile.";
    }
  }

  loadProfile();
})();

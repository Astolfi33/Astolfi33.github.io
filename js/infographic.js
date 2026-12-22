/* ==========================================================================
   Interactive Infographic CV — Data Visualizations (Zero-Dependency SVG/DOM)
   Evidence-based skill tiers (sorted descending) & interactive 5-pillar radar
   ========================================================================== */

(function () {
  const INFOGRAPHIC_DATA = {
    tiers: {
      es: [
        { level: 1, label: "Fundamentos", desc: "1 · Aprendizaje activo", color: "#93c5fd" },
        { level: 2, label: "Uso académico", desc: "2 · Asignaturas y labs", color: "#38bdf8" },
        { level: 3, label: "Aplicado", desc: "3 · Proyectos completos", color: "#1463ff" },
        { level: 4, label: "Core Stack", desc: "4 · Uso intensivo continuo", color: "#091326" }
      ],
      en: [
        { level: 1, label: "Exploring", desc: "1 · Active learning", color: "#93c5fd" },
        { level: 2, label: "Academic", desc: "2 · Coursework & labs", color: "#38bdf8" },
        { level: 3, label: "Applied", desc: "3 · End-to-end projects", color: "#1463ff" },
        { level: 4, label: "Core Stack", desc: "4 · Intensive daily stack", color: "#091326" }
      ]
    },

    skillCategories: {
      es: [
        { id: "all", label: "Todas" },
        { id: "languages", label: "Lenguajes" },
        { id: "db", label: "BBDD" },
        { id: "dev", label: "Desarrollo" },
        { id: "business", label: "Análisis de negocios" }
      ],
      en: [
        { id: "all", label: "All" },
        { id: "languages", label: "Languages" },
        { id: "db", label: "Databases" },
        { id: "dev", label: "Development" },
        { id: "business", label: "Business Analytics" }
      ]
    },

    skills: [
      {
        name: "Python",
        categories: ["languages", "dev"],
        level: 4,
        catLabel: { es: "Lenguaje principal", en: "Core language" },
        evidence: {
          es: "Flask API REST, diseño orientado a objetos, Pandas, NumPy y tests unitarios",
          en: "Flask REST API, object-oriented design, Pandas, NumPy & unit tests"
        }
      },
      {
        name: "SQL (MySQL / PostgreSQL)",
        categories: ["languages", "db"],
        level: 4,
        catLabel: { es: "Bases de datos relacionales", en: "Relational databases" },
        evidence: {
          es: "Modelado relacional, MySQL 8.0, SQLAlchemy ORM y PostgreSQL",
          en: "Relational modeling, MySQL 8.0, SQLAlchemy ORM & PostgreSQL"
        }
      },
      {
        name: "Pandas · NumPy · Matplotlib",
        categories: ["business", "dev"],
        level: 3,
        catLabel: { es: "Procesamiento y ETL", en: "Processing & ETL" },
        evidence: {
          es: "Limpieza, transformación, EDA y visualización en Big Data (UPM)",
          en: "Cleaning, transformation, EDA & visualization in Big Data (UPM)"
        }
      },
      {
        name: "Flask · API REST · OpenAPI",
        categories: ["dev"],
        level: 3,
        catLabel: { es: "Backend y contratos", en: "Backend & contracts" },
        evidence: {
          es: "Blueprints, CRUD completo, filtros GET y especificación OpenAPI 3.0.3",
          en: "Blueprints, full CRUD, GET filters & OpenAPI 3.0.3 spec"
        }
      },
      {
        name: "Git · GitHub · Linux · Jupyter",
        categories: ["dev"],
        level: 3,
        catLabel: { es: "Entorno de ingeniería", en: "Engineering workflow" },
        evidence: {
          es: "Control de versiones, entorno Unix y cuadernos reproducibles",
          en: "Version control, Unix CLI & reproducible notebooks"
        }
      },
      {
        name: "Business Analytics · Excel",
        categories: ["business"],
        level: 3,
        catLabel: { es: "Análisis de negocios", en: "Business analytics" },
        evidence: {
          es: "Wharton Online (65 h: clientes, operaciones, personas y contabilidad)",
          en: "Wharton Online (65 hrs: customer, ops, people & accounting)"
        }
      },
      {
        name: "Estadística y Modelado",
        categories: ["business"],
        level: 3,
        catLabel: { es: "Base cuantitativa", en: "Quantitative foundation" },
        evidence: {
          es: "Estadística ETSIT-UPM, análisis exploratorio y métricas deportivas",
          en: "ETSIT-UPM Statistics, exploratory analysis & sports metrics"
        }
      },
      {
        name: "HTML · CSS",
        categories: ["languages", "dev"],
        level: 3,
        catLabel: { es: "Frontend web", en: "Web frontend" },
        evidence: {
          es: "Plantillas cliente-servidor en Tecnologías Web y esta marca personal",
          en: "Client-server templates in Web Tech & this personal site"
        }
      },
      {
        name: "MongoDB (NoSQL)",
        categories: ["db"],
        level: 2,
        catLabel: { es: "Bases de datos documentales", en: "Document databases" },
        evidence: {
          es: "Bases de Datos No Relacionales (ETSIT-UPM)",
          en: "Non-Relational Databases coursework (ETSIT-UPM)"
        }
      },
      {
        name: "RDF · SPARQL",
        categories: ["languages", "db"],
        level: 2,
        catLabel: { es: "Datos enlazados", en: "Linked data" },
        evidence: {
          es: "Modelado semántico y consultas sobre grafos (Datos Enlazados, UPM)",
          en: "Semantic modeling & graph queries (Linked Data, UPM)"
        }
      },
      {
        name: "Docker",
        categories: ["dev"],
        level: 2,
        catLabel: { es: "Contenedores", en: "Containers" },
        evidence: {
          es: "Empaquetado y despliegue reproducible de la aplicación web y API",
          en: "Reproducible packaging & deployment for web app & API"
        }
      },
      {
        name: "Kubernetes",
        categories: ["dev"],
        level: 1,
        catLabel: { es: "Orquestación", en: "Orchestration" },
        evidence: {
          es: "En aprendizaje activo como evolución de despliegues en contenedores",
          en: "Actively learning to scale containerized deployments"
        }
      }
    ],

    radarAxes: [
      {
        score: 4.5,
        lines: { es: ["Datos y BBDD"], en: ["Data & DBs"] },
        shortName: { es: "Datos y BBDD", en: "Data & DBs" },
        title: { es: "Datos, Modelado y BBDD (4.5 / 5)", en: "Data, Modeling & DBs (4.5 / 5)" },
        evidence: {
          es: "Base sólida en SQL (MySQL/PostgreSQL), NoSQL (MongoDB), Datos Enlazados (RDF/SPARQL), Pandas y ETL en ETSIT-UPM.",
          en: "Strong foundation across SQL (MySQL/PostgreSQL), NoSQL (MongoDB), Linked Data (RDF/SPARQL), Pandas & ETL at ETSIT-UPM."
        }
      },
      {
        score: 4.2,
        lines: { es: ["Software", "y APIs"], en: ["Software", "& APIs"] },
        shortName: { es: "Software y APIs", en: "Software & APIs" },
        title: { es: "Ingeniería de Software y APIs (4.2 / 5)", en: "Software & API Engineering (4.2 / 5)" },
        evidence: {
          es: "Python modular orientado a objetos con tests unitarios, Flask Blueprints, OpenAPI 3.0.3, Git, Linux y Docker.",
          en: "Modular OOP Python with unit tests, Flask Blueprints, OpenAPI 3.0.3, Git, Linux & Docker."
        }
      },
      {
        score: 4.0,
        lines: { es: ["Negocio"], en: ["Business"] },
        shortName: { es: "Visión de Negocio", en: "Business Acumen" },
        title: { es: "Visión de Negocio (4.0 / 5)", en: "Business Acumen (4.0 / 5)" },
        evidence: {
          es: "Wharton Online Business Analytics (65 h) y validación de startup con 24 pasos de Disciplined Entrepreneurship (MIT).",
          en: "Wharton Online Business Analytics (65 hrs) & startup validation using MIT's 24-step Disciplined Entrepreneurship."
        }
      },
      {
        score: 4.6,
        lines: { es: ["Liderazgo"], en: ["Leadership"] },
        shortName: { es: "Comunicación y Liderazgo", en: "Communication & Leadership" },
        title: { es: "Comunicación y Liderazgo (4.6 / 5)", en: "Communication & Leadership (4.6 / 5)" },
        evidence: {
          es: "Subdelegado de clase, curso y titulación; experiencia cara al público en hostelería y voluntariado continuado desde 2015.",
          en: "Class, year & degree student rep; customer-facing hospitality under pressure; continuous volunteering since 2015."
        }
      },
      {
        score: 4.8,
        lines: { es: ["Alto", "Rendimiento"], en: ["High", "Performance"] },
        shortName: { es: "Perfil Internacional y Rendimiento", en: "International & High Performance" },
        title: { es: "Perfil Internacional y Alto Rendimiento (4.8 / 5)", en: "International & High Performance (4.8 / 5)" },
        evidence: {
          es: "Mejor Expediente de 1.º en la ETSIT-UPM (8,42/10, 6 MH) compaginado con OK Liga Plata e inglés C1 Cambridge (año escolar en Dorset, UK).",
          en: "Top 1st-Year GPA Award at ETSIT-UPM (8.42/10, 6 Honors) balanced with OK Liga Plata & Cambridge C1 (school year in Dorset, UK)."
        }
      }
    ],

    timelineFilters: {
      es: [
        { id: "all", label: "Todo" },
        { id: "academic", label: "Académico" },
        { id: "sport", label: "Deporte y Liderazgo" },
        { id: "experience", label: "Experiencia y Voluntariado" }
      ],
      en: [
        { id: "all", label: "All" },
        { id: "academic", label: "Academic" },
        { id: "sport", label: "Sports & Leadership" },
        { id: "experience", label: "Work & Volunteering" }
      ]
    },

    timeline: [
      {
        date: { es: "09/2024 – Actualidad", en: "09/2024 – Present" },
        track: "academic",
        badge: { es: "En curso · 8,42/10", en: "Ongoing · 8.42/10" },
        title: { es: "Grado en Ingeniería y Sistemas de Datos", en: "B.Sc. in Data Engineering & Systems" },
        org: "ETSIT — Universidad Politécnica de Madrid (UPM)",
        desc: {
          es: "2024–2028. Premio al Mejor Expediente de 1.º curso en la ETSIT-UPM (6 Matrículas de Honor). Subdelegado de clase, curso y titulación.",
          en: "2024–2028. Best 1st-Year Academic Record Award at ETSIT-UPM (6 Honors). Class, year, and degree student representative."
        }
      },
      {
        date: "07/2026",
        track: "academic",
        badge: { es: "Certificación", en: "Certification" },
        title: { es: "Business Analytics Specialization (65 h)", en: "Business Analytics Specialization (65 hrs)" },
        org: "Wharton Online — University of Pennsylvania",
        desc: {
          es: "Especialización en analítica de clientes, operaciones, personas y contabilidad.",
          en: "Specialization covering customer, operations, people, and accounting analytics."
        }
      },
      {
        date: { es: "2015 – Actualidad", en: "2015 – Present" },
        track: "experience",
        badge: { es: "Voluntariado continuo", en: "Ongoing volunteering" },
        title: { es: "Voluntario de Captación de Fondos", en: "Fundraising Volunteer" },
        org: "Proyecto Yo Nado Tú Donas · Sevilla, España",
        desc: {
          es: "Más de una década participando activamente cada año en iniciativas solidarias de captación de fondos.",
          en: "Over a decade participating actively every year in charity fundraising initiatives."
        }
      },
      {
        date: "07/2025 – 08/2025",
        track: "experience",
        badge: { es: "Experiencia laboral", en: "Work experience" },
        title: { es: "Camarero y Asistente de Sala", en: "Waiter & Floor Assistant" },
        org: "Calasanta Beach · Cádiz, España",
        desc: {
          es: "Atención al cliente en eventos privados de alto volumen y coordinación sala-cocina bajo picos de demanda.",
          en: "Client service in high-volume private events and fast kitchen-to-floor coordination under peak pressure."
        }
      },
      {
        date: "09/2024 – 06/2025",
        track: "sport",
        badge: { es: "Deporte Nacional", en: "National League" },
        title: { es: "Jugador de Hockey sobre Patines — OK Liga Plata", en: "Rink Hockey Player — OK Liga Plata" },
        org: "Club Patín Alcobendas · Madrid (2.ª división nacional)",
        desc: {
          es: "Competición en segunda división nacional compaginada con el primer curso de Ingeniería y Sistemas de Datos.",
          en: "Second national division competition balanced with first-year Data Engineering & Systems coursework."
        }
      },
      {
        date: "01/2022 – 06/2024",
        track: "experience",
        badge: { es: "Voluntariado", en: "Volunteering" },
        title: { es: "Fundación Real Betis Balompié y Fundación Fundomar", en: "Real Betis Balompié Foundation & Fundomar" },
        org: "Sevilla, España",
        desc: {
          es: "Apoyo operativo en terreno de juego durante partidos oficiales (2022–2024), acompañamiento a mayores y clasificación de ayuda humanitaria (2023–2024).",
          en: "Pitch-side matchday operations support (2022–2024), elderly companionship, and humanitarian aid logistics (2023–2024)."
        }
      },
      {
        date: "2010 – 06/2024",
        track: "sport",
        badge: { es: "1.ª Andaluza y Base", en: "Regional & National" },
        title: { es: "Jugador de Hockey sobre Patines — 1.ª Andaluza", en: "Rink Hockey Player — 1st Andalusian Division" },
        org: "Club Patín Irlandesas · Sevilla, España",
        desc: {
          es: "Catorce temporadas compitiendo desde los 4 años, con participación en Campeonatos de España, competiciones europeas y convocatorias de selección.",
          en: "Fourteen seasons competing since age 4, including Spanish Championships, European tournaments, and national team camps."
        }
      },
      {
        date: "09/2018 – 06/2019",
        track: "academic",
        badge: { es: "Internacional · C1", en: "International · C1" },
        title: { es: "Curso Escolar Completo en Reino Unido", en: "Full Academic Year in the United Kingdom" },
        org: "Dorset, Reino Unido",
        desc: {
          es: "Inmersión lingüística y cultural que consolidó mi nivel C1 de inglés (Cambridge English: Advanced).",
          en: "Full immersion year that consolidated my C1 English proficiency (Cambridge English: Advanced)."
        }
      }
    ],

    softSkills: {
      es: [
        "Comunicación efectiva",
        "Liderazgo y mediación",
        "Trabajo en equipo",
        "Gestión del tiempo bajo presión",
        "Atención al cliente",
        "Carnet de conducir B",
        "Incorporación inmediata",
        "Disponibilidad para viajar"
      ],
      en: [
        "Effective communication",
        "Leadership & mediation",
        "Teamwork",
        "Time management under pressure",
        "Client orientation",
        "Driver's license (B)",
        "Immediate availability",
        "Open to travel"
      ]
    }
  };

  let currentLang = "es";
  let activeSkillCat = "all";
  let activeTimelineTrack = "all";
  let activeRadarIdx = 0;

  function renderScaleLegend() {
    const el = document.getElementById("scaleLegend");
    if (!el) return;
    const tiers = INFOGRAPHIC_DATA.tiers[currentLang];
    el.innerHTML = tiers
      .map(
        (t) =>
          `<span class="scale-legend-item"><span class="scale-dot" style="background:${t.color}"></span>${t.desc}</span>`
      )
      .join("");
  }

  function renderSkillFilters() {
    const el = document.getElementById("skillFilters");
    if (!el) return;
    const cats = INFOGRAPHIC_DATA.skillCategories[currentLang];
    el.innerHTML = cats
      .map(
        (c) =>
          `<button type="button" class="filter-pill ${c.id === activeSkillCat ? "active" : ""}" data-cat="${c.id}" role="tab" aria-selected="${c.id === activeSkillCat}">${c.label}</button>`
      )
      .join("");

    el.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSkillCat = btn.dataset.cat;
        renderSkillFilters();
        renderSkillMatrix();
      });
    });
  }

  function renderSkillMatrix() {
    const el = document.getElementById("skillMatrix");
    if (!el) return;
    const tiers = INFOGRAPHIC_DATA.tiers[currentLang];
    const filtered =
      activeSkillCat === "all"
        ? [...INFOGRAPHIC_DATA.skills]
        : INFOGRAPHIC_DATA.skills.filter((s) => s.categories.includes(activeSkillCat));

    // Always sort strictly descending by level (4 -> 3 -> 2 -> 1)
    filtered.sort((a, b) => b.level - a.level);

    el.innerHTML = filtered
      .map((s) => {
        const tierObj = tiers[s.level - 1];
        const segs = [1, 2, 3, 4]
          .map((n) => `<span class="skill-seg ${n <= s.level ? "filled-" + s.level : ""}"></span>`)
          .join("");
        return `
          <div class="skill-row">
            <div>
              <span class="skill-name">${s.name}</span>
              <span class="skill-cat">${s.catLabel[currentLang]}</span>
            </div>
            <div class="skill-segments" aria-label="${tierObj.label} (${s.level}/4)">${segs}</div>
            <div class="skill-evidence">
              <span>${s.evidence[currentLang]}</span>
              <span class="skill-tier-tag">${tierObj.label}</span>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderRadar() {
    const container = document.getElementById("radarChartContainer");
    const detailBox = document.getElementById("radarDetailBox");
    const pillarList = document.getElementById("radarPillarList");
    if (!container || !detailBox) return;

    const axes = INFOGRAPHIC_DATA.radarAxes;
    const count = axes.length;
    const cx = 210;
    const cy = 166;
    const maxR = 92;
    const levels = [1, 2, 3, 4, 5];

    const pointAt = (idx, radius) => {
      const angle = (Math.PI * 2 * idx) / count - Math.PI / 2;
      return {
        x: cx + Math.cos(angle) * radius,
        y: cy + Math.sin(angle) * radius
      };
    };

    const gridPolygons = levels
      .map((lv) => {
        const r = (maxR * lv) / 5;
        const pts = axes.map((_, i) => {
          const p = pointAt(i, r);
          return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
        });
        return `<polygon points="${pts.join(" ")}" fill="${lv % 2 === 0 ? "rgba(241,245,249,0.55)" : "none"}" stroke="#cbd5e1" stroke-width="1" />`;
      })
      .join("");

    const spokes = axes
      .map((_, i) => {
        const p = pointAt(i, maxR);
        return `<line x1="${cx}" y1="${cy}" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}" stroke="#cbd5e1" stroke-width="1" />`;
      })
      .join("");

    const dataPts = axes.map((a, i) => pointAt(i, (maxR * a.score) / 5));
    const dataPoly = dataPts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");

    const scaleNumbers = [2, 4, 5]
      .map((lv) => {
        const y = cy - (maxR * lv) / 5;
        return `<text x="${cx + 5}" y="${y + 3}" font-family="JetBrains Mono, monospace" font-size="9" fill="#94a3b8">${lv}</text>`;
      })
      .join("");

    const vertices = dataPts
      .map((p, i) => {
        const isActive = i === activeRadarIdx;
        return `
          <g class="radar-node" data-idx="${i}" style="cursor:pointer;">
            <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${isActive ? 11 : 8}" fill="${isActive ? "rgba(20,99,255,0.22)" : "transparent"}" />
            <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${isActive ? 5.5 : 4.5}" fill="${isActive ? "#1463ff" : "#091326"}" stroke="#ffffff" stroke-width="2" />
          </g>
        `;
      })
      .join("");

    const labels = axes
      .map((a, i) => {
        const p = pointAt(i, maxR + 22);
        const anchor = Math.abs(p.x - cx) < 12 ? "middle" : p.x > cx ? "start" : "end";
        const isActive = i === activeRadarIdx;
        const lines = a.lines[currentLang];
        const baseY = lines.length > 1 ? p.y - 3 : p.y + 4;
        const tspans = lines
          .map(
            (ln, li) =>
              `<tspan x="${p.x.toFixed(1)}" dy="${li === 0 ? 0 : 14}">${ln}</tspan>`
          )
          .join("");
        return `
          <text
            x="${p.x.toFixed(1)}"
            y="${baseY.toFixed(1)}"
            text-anchor="${anchor}"
            font-family="Plus Jakarta Sans, sans-serif"
            font-size="11.5"
            font-weight="${isActive ? "800" : "600"}"
            fill="${isActive ? "#1463ff" : "#1e293b"}"
            class="radar-label"
            data-idx="${i}"
            style="cursor:pointer;"
          >${tspans}</text>
        `;
      })
      .join("");

    container.innerHTML = `
      <svg viewBox="0 0 420 320" class="radar-svg" role="img" aria-label="Profile 5-pillar radar chart">
        ${gridPolygons}
        ${spokes}
        ${scaleNumbers}
        <polygon points="${dataPoly}" fill="rgba(20, 99, 255, 0.2)" stroke="#1463ff" stroke-width="2.5" stroke-linejoin="round" />
        ${vertices}
        ${labels}
      </svg>
    `;

    const active = axes[activeRadarIdx];
    detailBox.innerHTML = `<strong>${active.title[currentLang]}</strong><span>${active.evidence[currentLang]}</span>`;

    if (pillarList) {
      pillarList.innerHTML = axes
        .map(
          (a, i) => `
          <button type="button" class="radar-pillar-btn ${i === activeRadarIdx ? "active" : ""}" data-idx="${i}">
            <span class="radar-pillar-name">${a.shortName[currentLang]}</span>
            <span class="radar-pillar-score">${a.score.toFixed(1)} / 5</span>
          </button>
        `
        )
        .join("");
    }

    const bindNodes = [
      ...container.querySelectorAll("[data-idx]"),
      ...(pillarList ? pillarList.querySelectorAll("[data-idx]") : [])
    ];
    bindNodes.forEach((node) => {
      const idx = Number(node.dataset.idx);
      const activate = () => {
        if (activeRadarIdx !== idx) {
          activeRadarIdx = idx;
          renderRadar();
        }
      };
      node.addEventListener("mouseenter", activate);
      node.addEventListener("click", activate);
    });
  }

  function renderTimelineFilters() {
    const el = document.getElementById("timelineFilters");
    if (!el) return;
    const filters = INFOGRAPHIC_DATA.timelineFilters[currentLang];
    el.innerHTML = filters
      .map(
        (f) =>
          `<button type="button" class="filter-pill ${f.id === activeTimelineTrack ? "active" : ""}" data-track="${f.id}" role="tab" aria-selected="${f.id === activeTimelineTrack}">${f.label}</button>`
      )
      .join("");

    el.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTimelineTrack = btn.dataset.track;
        renderTimelineFilters();
        renderTimeline();
      });
    });
  }

  function renderTimeline() {
    const el = document.getElementById("timelineList");
    if (!el) return;
    const items =
      activeTimelineTrack === "all"
        ? INFOGRAPHIC_DATA.timeline
        : INFOGRAPHIC_DATA.timeline.filter((t) => t.track === activeTimelineTrack);

    el.innerHTML = items
      .map(
        (item) => `
        <article class="tl-item" data-track="${item.track}">
          <div class="tl-meta">
            <span class="tl-date">${typeof item.date === "object" ? item.date[currentLang] : item.date}</span>
            <span class="tl-badge">${item.badge[currentLang]}</span>
          </div>
          <h4>${item.title[currentLang]}</h4>
          <div class="tl-org">${item.org}</div>
          <p class="tl-desc">${item.desc[currentLang]}</p>
        </article>
      `
      )
      .join("");
  }

  function renderSoftSkills() {
    const el = document.getElementById("softSkillsWrap");
    if (!el) return;
    el.innerHTML = INFOGRAPHIC_DATA.softSkills[currentLang]
      .map((s) => `<span class="soft-pill">${s}</span>`)
      .join("");
  }

  window.renderInfographic = function (lang) {
    currentLang = lang === "en" ? "en" : "es";
    renderScaleLegend();
    renderSkillFilters();
    renderSkillMatrix();
    renderRadar();
    renderTimelineFilters();
    renderTimeline();
    renderSoftSkills();
  };
})();

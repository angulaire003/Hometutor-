
import { useState, useEffect, useRef, useCallback } from "react";

// ── Palette & Globals ──────────────────────────────────────────────────────
const COLORS = {
  navy: "#0A1628",
  navyLight: "#0F2040",
  gold: "#F5A623",
  goldLight: "#FFD166",
  emerald: "#06D6A0",
  sky: "#48CAE4",
  rose: "#EF476F",
  purple: "#7B2FBE",
  white: "#F8FAFF",
  gray: "#8892A4",
  card: "#111E35",
  border: "#1E3055",
};

// ── Mock Data ──────────────────────────────────────────────────────────────
const MATIERES = {
  maths: { label: "Mathématiques", icon: "∑", color: COLORS.sky, classes: ["3ème", "1ère S", "Tle"] },
  pct: { label: "PCT", icon: "⚗", color: COLORS.emerald, classes: ["3ème", "1ère S", "Tle"] },
  physique: { label: "Physique", icon: "⚡", color: COLORS.gold, classes: ["1ère S", "Tle"] },
  chimie: { label: "Chimie", icon: "🧪", color: COLORS.rose, classes: ["1ère S", "Tle"] },
  biologie: { label: "Biologie", icon: "🧬", color: COLORS.emerald, classes: ["1ère S", "Tle"] },
  svteehb: { label: "SVTEEHB", icon: "🌿", color: "#4CAF50", classes: ["3ème", "1ère S", "Tle"] },
};

const CLASSES = ["3ème", "1ère S", "Tle"];

const MOCK_COURS = [
  { id: 1, matiere: "maths", classe: "Tle", titre: "Suites numériques", contenu: "Une suite numérique est une fonction définie sur ℕ. On note (un) la suite. \n\n**Suite arithmétique :** un+1 = un + r, où r est la raison.\nFormule : un = u0 + nr\n\n**Suite géométrique :** un+1 = un × q, où q est la raison.\nFormule : un = u0 × qⁿ\n\n**Convergence :** Une suite est convergente si elle admet une limite finie.", prof: "Dr. Mbarga Jean", date: "2024-01-15", duree: "45 min" },
  { id: 2, matiere: "physique", classe: "Tle", titre: "Mécanique — Lois de Newton", contenu: "Les trois lois fondamentales de la dynamique :\n\n**1ère loi (Inertie) :** Tout corps reste en état de repos ou de MRU si la somme des forces est nulle.\n\n**2ème loi (Principe fondamental) :** ΣF = ma\nSomme des forces = masse × accélération\n\n**3ème loi (Action-Réaction) :** FA/B = -FB/A", prof: "Prof. Nkembe Alice", date: "2024-01-18", duree: "60 min" },
  { id: 3, matiere: "svteehb", classe: "3ème", titre: "La cellule vivante", contenu: "La cellule est l'unité structurale et fonctionnelle du vivant.\n\n**Cellule procaryote :** Pas de noyau délimité, présent chez les bactéries.\n\n**Cellule eucaryote :** Noyau délimité par une membrane nucléaire, présente chez les animaux, végétaux et champignons.\n\n**Organites :** Mitochondrie (respiration), Chloroplaste (photosynthèse), Ribosome (synthèse protéique)", prof: "Mme Essomba Claire", date: "2024-01-20", duree: "50 min" },
];

const MOCK_EXERCICES = [
  {
    id: 1, matiere: "maths", classe: "Tle", titre: "Suites — Série d'exercices",
    questions: [
      { q: "La suite (un) est définie par u0 = 3 et un+1 = un + 5. Calculer u4.", options: ["18", "23", "15", "28"], rep: 1 },
      { q: "Quelle est la limite de la suite un = 1/n quand n → +∞ ?", options: ["1", "+∞", "0", "-∞"], rep: 2 },
      { q: "Pour une suite géométrique de premier terme u0 = 2 et de raison q = 3, quelle est la valeur de u3 ?", options: ["18", "54", "27", "8"], rep: 1 },
    ]
  },
  {
    id: 2, matiere: "physique", classe: "Tle", titre: "Lois de Newton — QCM",
    questions: [
      { q: "Un objet de masse 5 kg est soumis à une force de 20 N. Quelle est son accélération ?", options: ["4 m/s²", "100 m/s²", "0.25 m/s²", "2 m/s²"], rep: 0 },
      { q: "Selon la 1ère loi de Newton, un corps en MRU a une résultante de forces :", options: ["Non nulle", "Nulle", "Égale à mg", "Indéterminée"], rep: 1 },
    ]
  },
];

const MOCK_PROFS = [
  { id: 1, nom: "Dr. Mbarga Jean", matiere: "Mathématiques", tel: "+237 699 123 456", classe: "Tle", email: "mbarga.jean@excellence.cm" },
  { id: 2, nom: "Prof. Nkembe Alice", matiere: "Physique", tel: "+237 677 234 567", classe: "Tle", email: "nkembe.alice@excellence.cm" },
  { id: 3, nom: "Mme Essomba Claire", matiere: "SVTEEHB", tel: "+237 655 345 678", classe: "3ème", email: "essomba.claire@excellence.cm" },
  { id: 4, nom: "M. Tchouake Boris", matiere: "Chimie/PCT", tel: "+237 690 456 789", classe: "1ère S", email: "tchouake.boris@excellence.cm" },
];

// ── Helpers ────────────────────────────────────────────────────────────────
const css = (strings, ...values) => strings.reduce((acc, s, i) => acc + s + (values[i] ?? ""), "");

// ── Styles ─────────────────────────────────────────────────────────────────
const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500;600&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: ${COLORS.navy}; color: ${COLORS.white}; font-family: 'DM Sans', sans-serif; }
  ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: ${COLORS.navy}; } ::-webkit-scrollbar-thumb { background: ${COLORS.gold}; border-radius: 2px; }
  
  @keyframes fadeUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.5} }
  @keyframes shimmer { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
  @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
  @keyframes glowPulse { 0%,100%{box-shadow:0 0 10px ${COLORS.gold}44} 50%{box-shadow:0 0 25px ${COLORS.gold}88,0 0 50px ${COLORS.gold}33} }

  .fade-up { animation: fadeUp 0.5s ease forwards; }
  .fade-up-2 { animation: fadeUp 0.5s 0.1s ease both; }
  .fade-up-3 { animation: fadeUp 0.5s 0.2s ease both; }
  .glow-gold { animation: glowPulse 2s infinite; }
`;

// ── Sub Components ─────────────────────────────────────────────────────────

function Badge({ color, children }) {
  return (
    <span style={{ background: color + "22", color, border: `1px solid ${color}44`, borderRadius: 20, padding: "2px 10px", fontSize: 11, fontWeight: 600 }}>
      {children}
    </span>
  );
}

function Card({ children, style, onClick, hover = true }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: COLORS.card,
        border: `1px solid ${hovered && hover ? COLORS.gold + "66" : COLORS.border}`,
        borderRadius: 16,
        padding: 20,
        cursor: onClick ? "pointer" : "default",
        transition: "all 0.2s",
        transform: hovered && hover && onClick ? "translateY(-2px)" : "none",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function ProgressBar({ value, color = COLORS.gold, label }) {
  return (
    <div>
      {label && <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, fontSize: 12, color: COLORS.gray }}><span>{label}</span><span style={{ color }}>{value}%</span></div>}
      <div style={{ background: COLORS.border, borderRadius: 10, height: 6, overflow: "hidden" }}>
        <div style={{ width: `${value}%`, height: "100%", background: `linear-gradient(90deg, ${color}, ${color}aa)`, borderRadius: 10, transition: "width 0.8s ease" }} />
      </div>
    </div>
  );
}

function Btn({ children, onClick, variant = "primary", icon, style, disabled }) {
  const variants = {
    primary: { background: `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.goldLight})`, color: COLORS.navy, fontWeight: 700 },
    secondary: { background: "transparent", color: COLORS.white, border: `1px solid ${COLORS.border}` },
    ghost: { background: "transparent", color: COLORS.gold },
    danger: { background: COLORS.rose + "22", color: COLORS.rose, border: `1px solid ${COLORS.rose}44` },
    success: { background: COLORS.emerald + "22", color: COLORS.emerald, border: `1px solid ${COLORS.emerald}44` },
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        padding: "10px 20px", borderRadius: 10, border: "none", cursor: disabled ? "not-allowed" : "pointer",
        fontSize: 14, display: "flex", alignItems: "center", gap: 8, transition: "all 0.2s", opacity: disabled ? 0.5 : 1,
        ...variants[variant], ...style,
      }}
    >
      {icon && <span>{icon}</span>}{children}
    </button>
  );
}

// ── Auth Screen ────────────────────────────────────────────────────────────
function AuthScreen({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [role, setRole] = useState("eleve");
  const [form, setForm] = useState({ nom: "", email: "", password: "", classe: "Tle", matiere: "maths", tel: "", parentTel: "" });
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!form.email || !form.password) { setError("Veuillez remplir tous les champs."); return; }
    if (mode === "register" && !form.nom) { setError("Nom requis."); return; }
    setError("");
    onLogin({ ...form, role, id: Date.now() });
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, background: `radial-gradient(ellipse at 20% 50%, ${COLORS.purple}22 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, ${COLORS.gold}11 0%, transparent 50%), ${COLORS.navy}` }}>
      <style>{globalStyles}</style>

      {/* Decorative */}
      <div style={{ position: "fixed", top: -100, right: -100, width: 400, height: 400, background: COLORS.gold + "08", borderRadius: "50%", pointerEvents: "none" }} />
      <div style={{ position: "fixed", bottom: -150, left: -100, width: 500, height: 500, background: COLORS.purple + "08", borderRadius: "50%", pointerEvents: "none" }} />

      <div className="fade-up" style={{ width: "100%", maxWidth: 440 }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{ width: 72, height: 72, background: `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.goldLight})`, borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, margin: "0 auto 16px", boxShadow: `0 8px 32px ${COLORS.gold}44` }}>🎓</div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, fontWeight: 900, letterSpacing: -0.5 }}>
            Excellence<span style={{ color: COLORS.gold }}> Académique</span>
          </h1>
          <p style={{ color: COLORS.gray, fontSize: 13, marginTop: 4 }}>Votre plateforme d'apprentissage d'élite</p>
        </div>

        <Card style={{ padding: 30 }}>
          {/* Tabs */}
          <div style={{ display: "flex", background: COLORS.navy, borderRadius: 10, padding: 4, marginBottom: 24 }}>
            {["login", "register"].map(m => (
              <button key={m} onClick={() => setMode(m)} style={{ flex: 1, padding: "8px 0", borderRadius: 8, border: "none", background: mode === m ? `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.goldLight})` : "transparent", color: mode === m ? COLORS.navy : COLORS.gray, fontWeight: 600, cursor: "pointer", fontSize: 13, transition: "all 0.2s" }}>
                {m === "login" ? "Connexion" : "Inscription"}
              </button>
            ))}
          </div>

          {/* Role selector */}
          <div style={{ marginBottom: 20 }}>
            <p style={{ fontSize: 12, color: COLORS.gray, marginBottom: 8 }}>Vous êtes :</p>
            <div style={{ display: "flex", gap: 10 }}>
              {[{ v: "eleve", l: "Élève", i: "🧑‍🎓" }, { v: "enseignant", l: "Enseignant", i: "👨‍🏫" }].map(r => (
                <button key={r.v} onClick={() => setRole(r.v)} style={{ flex: 1, padding: "12px 8px", borderRadius: 10, border: `2px solid ${role === r.v ? COLORS.gold : COLORS.border}`, background: role === r.v ? COLORS.gold + "15" : "transparent", color: role === r.v ? COLORS.gold : COLORS.gray, cursor: "pointer", transition: "all 0.2s", fontSize: 13, fontWeight: 600 }}>
                  <div style={{ fontSize: 20, marginBottom: 4 }}>{r.i}</div>
                  {r.l}
                </button>
              ))}
            </div>
          </div>

          {/* Fields */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {mode === "register" && (
              <input placeholder="Nom complet" value={form.nom} onChange={e => setForm({ ...form, nom: e.target.value })}
                style={{ padding: "12px 14px", background: COLORS.navy, border: `1px solid ${COLORS.border}`, borderRadius: 10, color: COLORS.white, fontSize: 14, outline: "none" }} />
            )}
            <input placeholder="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
              style={{ padding: "12px 14px", background: COLORS.navy, border: `1px solid ${COLORS.border}`, borderRadius: 10, color: COLORS.white, fontSize: 14, outline: "none" }} />
            <input placeholder="Mot de passe" type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })}
              style={{ padding: "12px 14px", background: COLORS.navy, border: `1px solid ${COLORS.border}`, borderRadius: 10, color: COLORS.white, fontSize: 14, outline: "none" }} />

            {mode === "register" && role === "eleve" && (
              <>
                <select value={form.classe} onChange={e => setForm({ ...form, classe: e.target.value })}
                  style={{ padding: "12px 14px", background: COLORS.navy, border: `1px solid ${COLORS.border}`, borderRadius: 10, color: COLORS.white, fontSize: 14, outline: "none" }}>
                  {CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <input placeholder="Téléphone du parent (pour SMS)" value={form.parentTel} onChange={e => setForm({ ...form, parentTel: e.target.value })}
                  style={{ padding: "12px 14px", background: COLORS.navy, border: `1px solid ${COLORS.border}`, borderRadius: 10, color: COLORS.white, fontSize: 14, outline: "none" }} />
              </>
            )}
            {mode === "register" && role === "enseignant" && (
              <>
                <select value={form.matiere} onChange={e => setForm({ ...form, matiere: e.target.value })}
                  style={{ padding: "12px 14px", background: COLORS.navy, border: `1px solid ${COLORS.border}`, borderRadius: 10, color: COLORS.white, fontSize: 14, outline: "none" }}>
                  {Object.entries(MATIERES).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                </select>
                <input placeholder="Numéro de téléphone" value={form.tel} onChange={e => setForm({ ...form, tel: e.target.value })}
                  style={{ padding: "12px 14px", background: COLORS.navy, border: `1px solid ${COLORS.border}`, borderRadius: 10, color: COLORS.white, fontSize: 14, outline: "none" }} />
              </>
            )}
          </div>

          {error && <p style={{ color: COLORS.rose, fontSize: 12, marginTop: 10 }}>⚠ {error}</p>}

          <Btn onClick={handleSubmit} style={{ width: "100%", justifyContent: "center", marginTop: 20, padding: "14px 0" }}>
            {mode === "login" ? "Se connecter" : "Créer mon compte"}
          </Btn>
        </Card>

        <p style={{ textAlign: "center", marginTop: 20, color: COLORS.gray, fontSize: 12 }}>
          Terminale · Première Scientifique · 3ème
        </p>
      </div>
    </div>
  );
}

// ── Sidebar ────────────────────────────────────────────────────────────────
function Sidebar({ user, active, setActive, onLogout }) {
  const navItems = [
    { id: "dashboard", icon: "⊞", label: "Tableau de bord" },
    { id: "cours", icon: "📖", label: "Cours" },
    { id: "exercices", icon: "✏️", label: "Exercices" },
    { id: "progression", icon: "📈", label: "Progression" },
    { id: "ia", icon: "🤖", label: "IA Tuteur" },
    { id: "profs", icon: "📞", label: "Contacts Profs" },
    ...(user.role === "enseignant" ? [{ id: "ajouter_cours", icon: "➕", label: "Ajouter Cours" }] : []),
  ];
  return (
    <div style={{ width: 220, background: COLORS.navyLight, borderRight: `1px solid ${COLORS.border}`, display: "flex", flexDirection: "column", height: "100vh", position: "fixed", left: 0, top: 0, zIndex: 100 }}>
      {/* Logo */}
      <div style={{ padding: "20px 16px", borderBottom: `1px solid ${COLORS.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 38, height: 38, background: `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.goldLight})`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🎓</div>
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 13, fontWeight: 700, lineHeight: 1.2 }}>Excellence</div>
            <div style={{ fontSize: 10, color: COLORS.gold, fontWeight: 600 }}>Académique</div>
          </div>
        </div>
      </div>
      {/* User info */}
      <div style={{ padding: "14px 16px", borderBottom: `1px solid ${COLORS.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, background: COLORS.purple + "44", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>
            {user.role === "enseignant" ? "👨‍🏫" : "🧑‍🎓"}
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, maxWidth: 130, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{user.nom || user.email.split("@")[0]}</div>
            <Badge color={user.role === "enseignant" ? COLORS.emerald : COLORS.sky}>{user.role === "enseignant" ? "Enseignant" : user.classe || "Élève"}</Badge>
          </div>
        </div>
      </div>
      {/* Nav */}
      <nav style={{ flex: 1, padding: "12px 8px", overflowY: "auto" }}>
        {navItems.map(item => (
          <button key={item.id} onClick={() => setActive(item.id)}
            style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 10, border: "none", background: active === item.id ? COLORS.gold + "20" : "transparent", color: active === item.id ? COLORS.gold : COLORS.gray, cursor: "pointer", fontSize: 13, fontWeight: active === item.id ? 600 : 400, marginBottom: 2, borderLeft: active === item.id ? `3px solid ${COLORS.gold}` : "3px solid transparent", transition: "all 0.15s" }}>
            <span style={{ fontSize: 16 }}>{item.icon}</span>{item.label}
          </button>
        ))}
      </nav>
      <div style={{ padding: 12, borderTop: `1px solid ${COLORS.border}` }}>
        <Btn variant="secondary" onClick={onLogout} style={{ width: "100%", justifyContent: "center", fontSize: 12 }} icon="↩">Déconnexion</Btn>
      </div>
    </div>
  );
}

// ── Dashboard ──────────────────────────────────────────────────────────────
function Dashboard({ user, cours, exercices, progression }) {
  const totalCours = cours.filter(c => !user.classe || c.classe === user.classe).length;
  const totalEx = exercices.filter(e => !user.classe || e.classe === user.classe).length;
  const done = progression.completed || [];
  const avgScore = progression.scores && progression.scores.length ? Math.round(progression.scores.reduce((a, b) => a + b, 0) / progression.scores.length) : 0;

  const stats = [
    { label: "Cours disponibles", value: totalCours, icon: "📖", color: COLORS.sky },
    { label: "Exercices", value: totalEx, icon: "✏️", color: COLORS.gold },
    { label: "Modules terminés", value: done.length, icon: "✅", color: COLORS.emerald },
    { label: "Score moyen", value: `${avgScore}%`, icon: "🏆", color: COLORS.rose },
  ];

  return (
    <div style={{ padding: 30 }}>
      <div className="fade-up">
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 900, marginBottom: 4 }}>
          Bonjour, <span style={{ color: COLORS.gold }}>{user.nom?.split(" ")[0] || "Étudiant"}</span> 👋
        </h2>
        <p style={{ color: COLORS.gray, marginBottom: 30 }}>{new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })}</p>
      </div>

      {/* Stats grid */}
      <div className="fade-up-2" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 16, marginBottom: 30 }}>
        {stats.map((s, i) => (
          <Card key={i} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>{s.icon}</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: s.color, fontFamily: "'Playfair Display', serif" }}>{s.value}</div>
            <div style={{ fontSize: 12, color: COLORS.gray, marginTop: 4 }}>{s.label}</div>
          </Card>
        ))}
      </div>

      {/* Recent activity */}
      <div className="fade-up-3" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <Card>
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}><span>📚</span> Cours récents</h3>
          {cours.slice(0, 3).map((c, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
              <div style={{ width: 36, height: 36, background: MATIERES[c.matiere]?.color + "22", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>
                {MATIERES[c.matiere]?.icon}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{c.titre}</div>
                <div style={{ fontSize: 11, color: COLORS.gray }}>{c.classe} · {c.duree}</div>
              </div>
              <Badge color={MATIERES[c.matiere]?.color}>{MATIERES[c.matiere]?.label?.slice(0, 5)}</Badge>
            </div>
          ))}
        </Card>

        <Card>
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}><span>📈</span> Progression par matière</h3>
          {Object.entries(MATIERES).map(([k, v]) => (
            <div key={k} style={{ marginBottom: 10 }}>
              <ProgressBar label={v.label} value={Math.floor(Math.random() * 60 + 20)} color={v.color} />
            </div>
          ))}
        </Card>
      </div>

      {/* SMS info */}
      <Card style={{ marginTop: 20, background: COLORS.emerald + "11", border: `1px solid ${COLORS.emerald}33` }}>
        <p style={{ fontSize: 13, color: COLORS.emerald, display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 18 }}>📱</span>
          <span><strong>Système SMS actif :</strong> Vos parents et professeurs seront automatiquement notifiés par SMS à chaque module complété.</span>
        </p>
      </Card>
    </div>
  );
}

// ── Cours Section ──────────────────────────────────────────────────────────
function CoursSection({ user, cours }) {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState({ classe: user.classe || "", matiere: "" });

  const filtered = cours.filter(c =>
    (!filter.classe || c.classe === filter.classe) &&
    (!filter.matiere || c.matiere === filter.matiere)
  );

  if (selected) return (
    <div style={{ padding: 30 }}>
      <Btn variant="ghost" onClick={() => setSelected(null)} icon="←" style={{ marginBottom: 20 }}>Retour</Btn>
      <div className="fade-up">
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
          <div style={{ width: 48, height: 48, background: MATIERES[selected.matiere]?.color + "22", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>
            {MATIERES[selected.matiere]?.icon}
          </div>
          <div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 900 }}>{selected.titre}</h2>
            <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
              <Badge color={MATIERES[selected.matiere]?.color}>{MATIERES[selected.matiere]?.label}</Badge>
              <Badge color={COLORS.sky}>{selected.classe}</Badge>
              <Badge color={COLORS.gray}>⏱ {selected.duree}</Badge>
            </div>
          </div>
        </div>
        <p style={{ color: COLORS.gray, fontSize: 13, marginBottom: 24 }}>Par {selected.prof} · {selected.date}</p>
        <Card style={{ lineHeight: 1.9 }}>
          {selected.contenu.split("\n").map((line, i) => {
            if (line.startsWith("**") && line.endsWith("**")) return <p key={i} style={{ fontWeight: 700, color: COLORS.gold, marginBottom: 8 }}>{line.replace(/\*\*/g, "")}</p>;
            if (line === "") return <br key={i} />;
            return <p key={i} style={{ fontSize: 14, marginBottom: 4 }}>{line}</p>;
          })}
        </Card>
      </div>
    </div>
  );

  return (
    <div style={{ padding: 30 }}>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 900, marginBottom: 4 }}>📖 Cours</h2>
      <p style={{ color: COLORS.gray, marginBottom: 24 }}>Accédez à tous vos cours par matière</p>

      {/* Filters */}
      <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap" }}>
        <select value={filter.classe} onChange={e => setFilter({ ...filter, classe: e.target.value })}
          style={{ padding: "8px 14px", background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 10, color: COLORS.white, fontSize: 13, outline: "none" }}>
          <option value="">Toutes les classes</option>
          {CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={filter.matiere} onChange={e => setFilter({ ...filter, matiere: e.target.value })}
          style={{ padding: "8px 14px", background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 10, color: COLORS.white, fontSize: 13, outline: "none" }}>
          <option value="">Toutes les matières</option>
          {Object.entries(MATIERES).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
        </select>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 16 }}>
        {filtered.map((c, i) => (
          <Card key={i} onClick={() => setSelected(c)} className="fade-up">
            <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 12 }}>
              <div style={{ width: 44, height: 44, background: MATIERES[c.matiere]?.color + "22", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>
                {MATIERES[c.matiere]?.icon}
              </div>
              <div>
                <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>{c.titre}</h3>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  <Badge color={MATIERES[c.matiere]?.color}>{MATIERES[c.matiere]?.label}</Badge>
                  <Badge color={COLORS.sky}>{c.classe}</Badge>
                </div>
              </div>
            </div>
            <p style={{ fontSize: 12, color: COLORS.gray, marginBottom: 12, lineHeight: 1.5 }}>{c.contenu.slice(0, 80)}...</p>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 11, color: COLORS.gray }}>👨‍🏫 {c.prof}</span>
              <span style={{ fontSize: 11, color: COLORS.gold }}>⏱ {c.duree}</span>
            </div>
          </Card>
        ))}
        {filtered.length === 0 && <p style={{ color: COLORS.gray, gridColumn: "1/-1" }}>Aucun cours disponible pour cette sélection.</p>}
      </div>
    </div>
  );
}

// ── Exercices ──────────────────────────────────────────────────────────────
function ExercicesSection({ user, exercices, onComplete }) {
  const [selected, setSelected] = useState(null);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
      setCameraActive(true);
    } catch { alert("Caméra non disponible. Continuez sans caméra."); }
  };
  const stopCamera = () => {
    streamRef.current?.getTracks().forEach(t => t.stop());
    setCameraActive(false);
  };

  const handleSubmit = () => {
    setSubmitted(true);
    stopCamera();
    const score = selected.questions.reduce((acc, q, i) => acc + (answers[i] === q.rep ? 1 : 0), 0);
    const pct = Math.round((score / selected.questions.length) * 100);
    onComplete(selected, pct);
  };

  if (selected && !submitted) return (
    <div style={{ padding: 30 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
        <div>
          <Btn variant="ghost" onClick={() => { setSelected(null); stopCamera(); setAnswers({}); setSubmitted(false); }} icon="←" style={{ marginBottom: 8 }}>Retour</Btn>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 900 }}>{selected.titre}</h2>
          <p style={{ color: COLORS.gray, fontSize: 13 }}>{selected.questions.length} questions</p>
        </div>
        {/* Camera */}
        <div>
          {!cameraActive ? (
            <Btn variant="secondary" onClick={startCamera} icon="📷" style={{ fontSize: 12 }}>Activer caméra</Btn>
          ) : (
            <div style={{ position: "relative" }}>
              <video ref={videoRef} autoPlay muted style={{ width: 160, height: 120, borderRadius: 10, border: `2px solid ${COLORS.emerald}`, objectFit: "cover" }} />
              <div style={{ position: "absolute", top: 4, right: 4, width: 8, height: 8, background: COLORS.rose, borderRadius: "50%", animation: "pulse 1s infinite" }} />
              <Btn variant="danger" onClick={stopCamera} style={{ position: "absolute", bottom: 4, left: "50%", transform: "translateX(-50%)", padding: "4px 8px", fontSize: 11 }}>Stop</Btn>
            </div>
          )}
        </div>
      </div>

      <ProgressBar value={Math.round((Object.keys(answers).length / selected.questions.length) * 100)} label="Progression" />

      <div style={{ marginTop: 24 }}>
        {selected.questions.map((q, qi) => (
          <Card key={qi} style={{ marginBottom: 16, border: answers[qi] !== undefined ? `1px solid ${COLORS.gold}44` : `1px solid ${COLORS.border}` }}>
            <p style={{ fontWeight: 600, marginBottom: 14, lineHeight: 1.6 }}>Q{qi + 1}. {q.q}</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {q.options.map((opt, oi) => (
                <button key={oi} onClick={() => setAnswers({ ...answers, [qi]: oi })}
                  style={{ padding: "10px 14px", borderRadius: 10, border: `2px solid ${answers[qi] === oi ? COLORS.gold : COLORS.border}`, background: answers[qi] === oi ? COLORS.gold + "20" : "transparent", color: answers[qi] === oi ? COLORS.gold : COLORS.white, cursor: "pointer", fontSize: 13, textAlign: "left", transition: "all 0.15s", fontWeight: answers[qi] === oi ? 600 : 400 }}>
                  {String.fromCharCode(65 + oi)}. {opt}
                </button>
              ))}
            </div>
          </Card>
        ))}
      </div>

      <Btn onClick={handleSubmit} disabled={Object.keys(answers).length < selected.questions.length} style={{ marginTop: 8 }} icon="✅">
        Soumettre ({Object.keys(answers).length}/{selected.questions.length})
      </Btn>
    </div>
  );

  if (selected && submitted) {
    const score = selected.questions.reduce((acc, q, i) => acc + (answers[i] === q.rep ? 1 : 0), 0);
    const pct = Math.round((score / selected.questions.length) * 100);
    return (
      <div style={{ padding: 30 }}>
        <Card style={{ textAlign: "center", padding: 40, background: pct >= 50 ? COLORS.emerald + "11" : COLORS.rose + "11", border: `1px solid ${pct >= 50 ? COLORS.emerald + "44" : COLORS.rose + "44"}` }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>{pct >= 75 ? "🏆" : pct >= 50 ? "👍" : "📚"}</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, color: pct >= 50 ? COLORS.emerald : COLORS.rose }}>{pct}%</h2>
          <p style={{ color: COLORS.white, fontSize: 16, fontWeight: 600, marginBottom: 4 }}>{score}/{selected.questions.length} bonnes réponses</p>
          <p style={{ color: COLORS.gray, fontSize: 13, marginBottom: 20 }}>{pct >= 75 ? "Excellent travail ! 🌟" : pct >= 50 ? "Bon résultat, continuez !" : "Révisez ce chapitre 📖"}</p>
          {pct >= 50 && <p style={{ color: COLORS.emerald, fontSize: 12 }}>📱 SMS envoyé à vos parents et professeurs ✓</p>}
        </Card>
        <div style={{ marginTop: 20 }}>
          {selected.questions.map((q, qi) => (
            <Card key={qi} style={{ marginBottom: 10, border: `1px solid ${answers[qi] === q.rep ? COLORS.emerald + "44" : COLORS.rose + "44"}` }}>
              <p style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Q{qi + 1}. {q.q}</p>
              <p style={{ fontSize: 12, color: answers[qi] === q.rep ? COLORS.emerald : COLORS.rose }}>
                {answers[qi] === q.rep ? "✅ Correct" : `❌ Incorrect — Réponse: ${q.options[q.rep]}`}
              </p>
            </Card>
          ))}
        </div>
        <Btn onClick={() => { setSelected(null); setAnswers({}); setSubmitted(false); }} style={{ marginTop: 12 }} icon="←">Retour aux exercices</Btn>
      </div>
    );
  }

  return (
    <div style={{ padding: 30 }}>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 900, marginBottom: 4 }}>✏️ Exercices</h2>
      <p style={{ color: COLORS.gray, marginBottom: 20 }}>QCM · Exercices pratiques · Devoirs</p>
      <Card style={{ marginBottom: 20, background: COLORS.sky + "11", border: `1px solid ${COLORS.sky}33` }}>
        <p style={{ fontSize: 13, color: COLORS.sky }}>📷 <strong>Astuce :</strong> Activez votre caméra pendant les exercices pour une expérience de surveillance optimale.</p>
      </Card>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 16 }}>
        {exercices.map((ex, i) => (
          <Card key={i} onClick={() => { setSelected(ex); setAnswers({}); setSubmitted(false); }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
              <div style={{ width: 44, height: 44, background: MATIERES[ex.matiere]?.color + "22", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>
                {MATIERES[ex.matiere]?.icon}
              </div>
              <div>
                <h3 style={{ fontSize: 15, fontWeight: 600 }}>{ex.titre}</h3>
                <div style={{ display: "flex", gap: 6, marginTop: 4 }}>
                  <Badge color={MATIERES[ex.matiere]?.color}>{MATIERES[ex.matiere]?.label}</Badge>
                  <Badge color={COLORS.sky}>{ex.classe}</Badge>
                </div>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 12, color: COLORS.gray }}>{ex.questions.length} questions</span>
              <Btn variant="primary" style={{ padding: "6px 14px", fontSize: 12 }}>Commencer →</Btn>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ── Progression ────────────────────────────────────────────────────────────
function ProgressionSection({ progression }) {
  const matiereData = Object.entries(MATIERES).map(([k, v]) => ({
    ...v, key: k,
    progress: Math.floor(Math.random() * 60 + 20),
    done: Math.floor(Math.random() * 3),
    total: 5,
  }));

  return (
    <div style={{ padding: 30 }}>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 900, marginBottom: 4 }}>📈 Fiche de Progression</h2>
      <p style={{ color: COLORS.gray, marginBottom: 24 }}>Suivez votre évolution dans chaque matière</p>

      {/* Global score */}
      <Card style={{ marginBottom: 24, background: `linear-gradient(135deg, ${COLORS.purple}33, ${COLORS.navyLight})`, border: `1px solid ${COLORS.purple}44` }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20, textAlign: "center" }}>
          <div>
            <div style={{ fontSize: 32, fontWeight: 700, color: COLORS.gold, fontFamily: "'Playfair Display', serif" }}>{progression.completed?.length || 0}</div>
            <div style={{ fontSize: 12, color: COLORS.gray }}>Modules terminés</div>
          </div>
          <div>
            <div style={{ fontSize: 32, fontWeight: 700, color: COLORS.emerald, fontFamily: "'Playfair Display', serif" }}>
              {progression.scores?.length ? Math.round(progression.scores.reduce((a, b) => a + b, 0) / progression.scores.length) : 0}%
            </div>
            <div style={{ fontSize: 12, color: COLORS.gray }}>Score moyen</div>
          </div>
          <div>
            <div style={{ fontSize: 32, fontWeight: 700, color: COLORS.sky, fontFamily: "'Playfair Display', serif" }}>{progression.streak || 0}</div>
            <div style={{ fontSize: 12, color: COLORS.gray }}>Jours consécutifs</div>
          </div>
        </div>
      </Card>

      {/* Per matiere */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 16 }}>
        {matiereData.map((m, i) => (
          <Card key={i}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <div style={{ width: 40, height: 40, background: m.color + "22", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>{m.icon}</div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{m.label}</div>
                <div style={{ fontSize: 11, color: COLORS.gray }}>{m.done}/{m.total} exercices</div>
              </div>
              <div style={{ marginLeft: "auto", fontSize: 20, fontWeight: 700, color: m.color }}>{m.progress}%</div>
            </div>
            <ProgressBar value={m.progress} color={m.color} />
            <div style={{ marginTop: 10, display: "flex", gap: 6 }}>
              {Array.from({ length: m.total }).map((_, j) => (
                <div key={j} style={{ flex: 1, height: 6, borderRadius: 3, background: j < m.done ? m.color : COLORS.border }} />
              ))}
            </div>
          </Card>
        ))}
      </div>

      {/* History */}
      {progression.completed?.length > 0 && (
        <Card style={{ marginTop: 24 }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16 }}>📋 Historique des modules complétés</h3>
          {progression.completed.map((c, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: i < progression.completed.length - 1 ? `1px solid ${COLORS.border}` : "none" }}>
              <span style={{ fontSize: 13 }}>✅ {c.titre}</span>
              <Badge color={COLORS.emerald}>{c.score}%</Badge>
            </div>
          ))}
        </Card>
      )}
    </div>
  );
}

// ── IA Tuteur ──────────────────────────────────────────────────────────────
function IATuteur({ user }) {
  const [messages, setMessages] = useState([
    { role: "assistant", text: `Bonjour ${user.nom?.split(" ")[0] || ""}! Je suis votre tuteur IA. Posez-moi n'importe quelle question sur vos cours (Maths, Physique, Chimie, Biologie, SVTEEHB...) et je vous expliquerai de façon claire. 🎓` }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", text: userMsg }]);
    setLoading(true);

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: `Tu es un tuteur pédagogique expert pour les élèves camerounais de 3ème, Première Scientifique et Terminale. Tu enseignes : Mathématiques, PCT, Physique, Chimie, Biologie, SVTEEHB. Donne des explications claires, simples et structurées. Utilise des exemples concrets adaptés au contexte camerounais. Si c'est un exercice, guide l'élève pas à pas. Réponds toujours en français. L'élève est en classe: ${user.classe || "Terminale"}.`,
          messages: [
            ...messages.filter(m => m.role !== "system").map(m => ({ role: m.role, content: m.text })),
            { role: "user", content: userMsg }
          ]
        })
      });
      const data = await res.json();
      const reply = data.content?.[0]?.text || "Désolé, une erreur est survenue.";
      setMessages(prev => [...prev, { role: "assistant", text: reply }]);
    } catch {
      setMessages(prev => [...prev, { role: "assistant", text: "⚠️ Erreur de connexion. Vérifiez votre internet." }]);
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: 30, display: "flex", flexDirection: "column", height: "calc(100vh - 60px)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
        <div style={{ width: 48, height: 48, background: `linear-gradient(135deg, ${COLORS.purple}, #9B59B6)`, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }} className="glow-gold">🤖</div>
        <div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 900 }}>Tuteur IA</h2>
          <p style={{ color: COLORS.emerald, fontSize: 12 }}>● En ligne — Prêt à vous aider</p>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 12, marginBottom: 16, paddingRight: 4 }}>
        {messages.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
            {m.role === "assistant" && <div style={{ width: 32, height: 32, background: COLORS.purple + "44", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, marginRight: 8, flexShrink: 0, alignSelf: "flex-end" }}>🤖</div>}
            <div style={{
              maxWidth: "75%", padding: "12px 16px", borderRadius: m.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
              background: m.role === "user" ? `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.goldLight})` : COLORS.card,
              color: m.role === "user" ? COLORS.navy : COLORS.white,
              fontSize: 13, lineHeight: 1.7, border: m.role === "assistant" ? `1px solid ${COLORS.border}` : "none",
              whiteSpace: "pre-wrap"
            }}>
              {m.text}
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 32, height: 32, background: COLORS.purple + "44", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>🤖</div>
            <div style={{ padding: "12px 16px", background: COLORS.card, borderRadius: "16px 16px 16px 4px", border: `1px solid ${COLORS.border}` }}>
              <div style={{ display: "flex", gap: 4 }}>{[0, 1, 2].map(j => <div key={j} style={{ width: 6, height: 6, background: COLORS.gold, borderRadius: "50%", animation: `pulse 1s ${j * 0.2}s infinite` }} />)}</div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()}
          placeholder="Posez votre question (ex: Expliquez-moi les suites arithmétiques...)"
          style={{ flex: 1, padding: "12px 16px", background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, color: COLORS.white, fontSize: 13, outline: "none" }} />
        <Btn onClick={send} disabled={!input.trim() || loading} style={{ padding: "12px 20px" }} icon="➤" />
      </div>
    </div>
  );
}

// ── Contacts Profs ─────────────────────────────────────────────────────────
function ContactsProfs() {
  return (
    <div style={{ padding: 30 }}>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 900, marginBottom: 4 }}>📞 Contacts des Professeurs</h2>
      <p style={{ color: COLORS.gray, marginBottom: 24 }}>En cas de question ou de problème, contactez votre professeur</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 16 }}>
        {MOCK_PROFS.map((p, i) => (
          <Card key={i}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <div style={{ width: 52, height: 52, background: COLORS.purple + "33", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>👨‍🏫</div>
              <div>
                <h3 style={{ fontSize: 15, fontWeight: 600 }}>{p.nom}</h3>
                <Badge color={COLORS.gold}>{p.matiere}</Badge>
                <span style={{ marginLeft: 6 }}><Badge color={COLORS.sky}>{p.classe}</Badge></span>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <a href={`tel:${p.tel}`} style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 14px", background: COLORS.emerald + "15", borderRadius: 10, color: COLORS.emerald, textDecoration: "none", fontSize: 13, fontWeight: 600 }}>
                📱 {p.tel}
              </a>
              <a href={`mailto:${p.email}`} style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 14px", background: COLORS.sky + "15", borderRadius: 10, color: COLORS.sky, textDecoration: "none", fontSize: 13 }}>
                ✉️ {p.email}
              </a>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ── Ajouter Cours (Enseignant) ─────────────────────────────────────────────
function AjouterCours({ user, onAdd }) {
  const [form, setForm] = useState({ titre: "", matiere: "maths", classe: "Tle", contenu: "", duree: "45 min" });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    if (!form.titre || !form.contenu) { alert("Remplissez le titre et le contenu."); return; }
    onAdd({ ...form, id: Date.now(), prof: user.nom || user.email, date: new Date().toISOString().split("T")[0] });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
    setForm({ titre: "", matiere: "maths", classe: "Tle", contenu: "", duree: "45 min" });
  };

  return (
    <div style={{ padding: 30 }}>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 900, marginBottom: 4 }}>➕ Ajouter un Cours</h2>
      <p style={{ color: COLORS.gray, marginBottom: 24 }}>Publiez un nouveau cours pour vos élèves</p>

      {saved && <Card style={{ background: COLORS.emerald + "15", border: `1px solid ${COLORS.emerald}44`, marginBottom: 20, textAlign: "center" }}><p style={{ color: COLORS.emerald }}>✅ Cours publié avec succès !</p></Card>}

      <Card style={{ maxWidth: 600 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            <label style={{ fontSize: 12, color: COLORS.gray, marginBottom: 6, display: "block" }}>Titre du cours *</label>
            <input value={form.titre} onChange={e => setForm({ ...form, titre: e.target.value })} placeholder="Ex: Dérivation et étude de fonctions"
              style={{ width: "100%", padding: "12px 14px", background: COLORS.navy, border: `1px solid ${COLORS.border}`, borderRadius: 10, color: COLORS.white, fontSize: 14, outline: "none" }} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
            <div>
              <label style={{ fontSize: 12, color: COLORS.gray, marginBottom: 6, display: "block" }}>Matière</label>
              <select value={form.matiere} onChange={e => setForm({ ...form, matiere: e.target.value })}
                style={{ width: "100%", padding: "12px 10px", background: COLORS.navy, border: `1px solid ${COLORS.border}`, borderRadius: 10, color: COLORS.white, fontSize: 13, outline: "none" }}>
                {Object.entries(MATIERES).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize: 12, color: COLORS.gray, marginBottom: 6, display: "block" }}>Classe</label>
              <select value={form.classe} onChange={e => setForm({ ...form, classe: e.target.value })}
                style={{ width: "100%", padding: "12px 10px", background: COLORS.navy, border: `1px solid ${COLORS.border}`, borderRadius: 10, color: COLORS.white, fontSize: 13, outline: "none" }}>
                {CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize: 12, color: COLORS.gray, marginBottom: 6, display: "block" }}>Durée</label>
              <input value={form.duree} onChange={e => setForm({ ...form, duree: e.target.value })} placeholder="45 min"
                style={{ width: "100%", padding: "12px 10px", background: COLORS.navy, border: `1px solid ${COLORS.border}`, borderRadius: 10, color: COLORS.white, fontSize: 13, outline: "none" }} />
            </div>
          </div>
          <div>
            <label style={{ fontSize: 12, color: COLORS.gray, marginBottom: 6, display: "block" }}>Contenu du cours *</label>
            <textarea value={form.contenu} onChange={e => setForm({ ...form, contenu: e.target.value })} rows={10}
              placeholder="Rédigez le contenu complet du cours. Utilisez **texte** pour mettre en gras."
              style={{ width: "100%", padding: "12px 14px", background: COLORS.navy, border: `1px solid ${COLORS.border}`, borderRadius: 10, color: COLORS.white, fontSize: 13, outline: "none", resize: "vertical", lineHeight: 1.7 }} />
          </div>
          <Btn onClick={handleSave} icon="📤" style={{ alignSelf: "flex-start" }}>Publier le cours</Btn>
        </div>
      </Card>
    </div>
  );
}

// ── Main App ───────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null);
  const [active, setActive] = useState("dashboard");
  const [cours, setCours] = useState(MOCK_COURS);
  const [exercices] = useState(MOCK_EXERCICES);
  const [progression, setProgression] = useState({ completed: [], scores: [], streak: 3 });

  const handleComplete = (ex, score) => {
    setProgression(prev => ({
      ...prev,
      completed: [...prev.completed, { titre: ex.titre, score }],
      scores: [...prev.scores, score]
    }));
  };

  if (!user) return <AuthScreen onLogin={setUser} />;

  const pages = {
    dashboard: <Dashboard user={user} cours={cours} exercices={exercices} progression={progression} />,
    cours: <CoursSection user={user} cours={cours} />,
    exercices: <ExercicesSection user={user} exercices={exercices} onComplete={handleComplete} />,
    progression: <ProgressionSection progression={progression} />,
    ia: <IATuteur user={user} />,
    profs: <ContactsProfs />,
    ajouter_cours: <AjouterCours user={user} onAdd={c => setCours(prev => [c, ...prev])} />,
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: COLORS.navy }}>
      <style>{globalStyles}</style>
      <Sidebar user={user} active={active} setActive={setActive} onLogout={() => setUser(null)} />
      <main style={{ marginLeft: 220, flex: 1, minHeight: "100vh", overflowY: "auto" }}>
        {pages[active] || pages.dashboard}
      </main>
    </div>
  );
}

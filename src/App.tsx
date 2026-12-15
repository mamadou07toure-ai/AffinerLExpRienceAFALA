import { useEffect, useRef, useState } from "react";

type Screen = "home" | "worlds" | "record" | "validate" | "leaderboard" | "profile";
type ExperienceMode = "decouverte" | "equilibre" | "immersion";
type GuideId = "aissatou" | "mamadou" | "mmah";
type IconName =
  | "home"
  | "play"
  | "check"
  | "trophy"
  | "user"
  | "bell"
  | "arrow"
  | "mic"
  | "pause"
  | "volume"
  | "shield"
  | "flame"
  | "star"
  | "signal"
  | "lock"
  | "close"
  | "redo";

function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    home: (
      <>
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v11h14V9M9 20v-6h6v6" />
      </>
    ),
    play: <path d="m8 5 11 7-11 7Z" />,
    check: <path d="m5 12 4 4L19 6" />,
    trophy: (
      <>
        <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0Z" />
        <path d="M7 6H4v2a4 4 0 0 0 4 4M17 6h3v2a4 4 0 0 1-4 4" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </>
    ),
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
        <path d="M10 21h4" />
      </>
    ),
    arrow: (
      <>
        <path d="m9 18 6-6-6-6" />
      </>
    ),
    mic: (
      <>
        <rect x="8" y="3" width="8" height="13" rx="4" />
        <path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6" />
      </>
    ),
    pause: (
      <>
        <path d="M9 5v14M15 5v14" />
      </>
    ),
    volume: (
      <>
        <path d="M11 5 6 9H3v6h3l5 4Z" />
        <path d="M15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12" />
      </>
    ),
    shield: (
      <>
        <path d="M12 22s8-3 8-10V5l-8-3-8 3v7c0 7 8 10 8 10" />
        <path d="m9 12 2 2 4-5" />
      </>
    ),
    flame: (
      <path d="M13 22c4-1 7-4 7-9 0-4-2-7-5-10 0 4-2 5-3 7-1-2-2-3-4-4 0 3-4 5-4 9 0 4 3 7 7 7-2-1-3-3-2-5 1 1 2 2 3 2 2-1 3-3 2-6 3 3 4 7-1 9Z" />
    ),
    star: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9Z" />,
    signal: (
      <>
        <path d="M5 16a10 10 0 0 1 14 0M8 19a6 6 0 0 1 8 0" />
        <circle cx="12" cy="22" r=".6" />
      </>
    ),
    lock: (
      <>
        <rect x="5" y="10" width="14" height="11" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </>
    ),
    close: (
      <>
        <path d="m6 6 12 12M18 6 6 18" />
      </>
    ),
    redo: (
      <>
        <path d="M20 7v5h-5" />
        <path d="M19 12a7 7 0 1 0-2 5" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function Button({
  children,
  variant = "primary",
  icon,
  onClick,
  disabled,
  className = "",
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  icon?: IconName;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <button
      className={`button button--${variant} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {icon && <Icon name={icon} />}
      <span>{children}</span>
    </button>
  );
}

const worlds = [
  {
    id: "01",
    title: "Les salutations",
    desc: "Rencontrer, saluer et prendre congé",
    progress: 68,
    icon: "Aa",
    tone: "orange",
    levels: 12,
    image: "/world-salutations.webp",
    location: "Conakry · Le quartier",
    prompt: "Comment saluerais-tu cette personne ?",
    context: "Vous vous rencontrez le matin devant une maison du quartier.",
  },
  {
    id: "02",
    title: "Le marché",
    desc: "Produits, prix et conversations du quotidien",
    progress: 35,
    icon: "₣",
    tone: "blue",
    levels: 16,
    image: "/world-market.webp",
    location: "Conakry · Le marché",
    prompt: "Comment demanderais-tu le prix de ce produit ?",
    context: "Tu souhaites acheter un produit au marché et engager la conversation.",
  },
  {
    id: "03",
    title: "La maison",
    desc: "Famille, objets et activités de la maison",
    progress: 12,
    icon: "⌂",
    tone: "violet",
    levels: 14,
    image: "/world-home.webp",
    location: "Kindia · La cour familiale",
    prompt: "Comment présenterais-tu cet objet de la maison ?",
    context: "Un proche te demande de décrire un objet utilisé dans la cour.",
  },
  {
    id: "04",
    title: "Nature et environnement",
    desc: "Paysages, plantes, météo et environnement",
    progress: 0,
    icon: "✦",
    tone: "green",
    levels: 20,
    image: "/world-nature.webp",
    location: "Fouta-Djalon · Les hauts plateaux",
    prompt: "Comment décrirais-tu ce paysage ?",
    context: "Tu racontes à un proche ce que tu observes dans ce paysage naturel.",
  },
];

const guides: Record<GuideId, { name: string; avatar: string; role: string }> = {
  aissatou: { name: "Aïssatou", avatar: "/avatar-2.webp", role: "Guide bienveillante" },
  mamadou: { name: "Mamadou", avatar: "/avatar-1.webp", role: "Guide aventure" },
  mmah: { name: "M’Mah", avatar: "/avatar-4.webp", role: "Guide communauté" },
};

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div className="brand" aria-label="AFALA">
      <img
        src={compact ? "/afala-app-icon.webp" : "/afala-logo-horizontal.webp"}
        alt={compact ? "Symbole AFALA" : "AFALA"}
      />
      {!compact && <small>JOUE. PARLE. CONTRIBUE.</small>}
    </div>
  );
}

function UserAvatar({
  src,
  name,
  size = "medium",
  online = false,
  speaking = false,
}: {
  src: string;
  name: string;
  size?: "small" | "medium" | "large";
  online?: boolean;
  speaking?: boolean;
}) {
  return (
    <div
      className={`user-avatar user-avatar--${size} ${online ? "is-online" : ""} ${speaking ? "is-speaking" : ""}`}
    >
      <img src={src} alt={`Portrait de ${name}`} />
      {online && <i aria-label="En ligne" />}
      {speaking && (
        <span className="avatar-sound" aria-label="Parle actuellement">
          <b />
          <b />
          <b />
        </span>
      )}
    </div>
  );
}

function AppHeader({ onProfile }: { onProfile: () => void }) {
  return (
    <header className="app-header">
      <Brand />
      <div className="header-actions">
        <div className="online-pill">
          <span /> En ligne
        </div>
        <button className="icon-button" aria-label="Notifications">
          <Icon name="bell" />
        </button>
        <button className="avatar-trigger" aria-label="Ouvrir le profil" onClick={onProfile}>
          <UserAvatar src="/avatar-1.webp" name="Mamadou" size="small" online />
        </button>
      </div>
    </header>
  );
}

function BottomNav({ screen, setScreen }: { screen: Screen; setScreen: (s: Screen) => void }) {
  const items: { id: Screen; label: string; icon: IconName }[] = [
    { id: "home", label: "Accueil", icon: "home" },
    { id: "worlds", label: "Jouer", icon: "play" },
    { id: "validate", label: "Valider", icon: "check" },
    { id: "leaderboard", label: "Classement", icon: "trophy" },
    { id: "profile", label: "Profil", icon: "user" },
  ];
  return (
    <nav className="bottom-nav" aria-label="Navigation principale">
      {items.map((item, i) => (
        <button
          key={`${item.label}-${i}`}
          className={screen === item.id ? "active" : ""}
          onClick={() => setScreen(item.id)}
        >
          <Icon name={item.icon} />
          <span>{item.label}</span>
          {item.id === "validate" && <i>4</i>}
        </button>
      ))}
    </nav>
  );
}

function Home({ go }: { go: (s: Screen) => void }) {
  return (
    <main className="page home-page">
      <section className="hero">
        <div className="hero__copy">
          <span className="eyebrow eyebrow--light">NIVEAU 8 · EXPLORATEUR</span>
          <h1>Bonjour Mamadou !</h1>
          <p>Prêt à faire entendre ta voix aujourd’hui ?</p>
          <div className="hero__actions">
            <Button onClick={() => go("worlds")} icon="play">
              Jouer maintenant
            </Button>
            <Button onClick={() => go("validate")} variant="secondary" icon="check">
              Valider une voix
            </Button>
          </div>
        </div>
        <div className="hero__visual">
          <div className="speech-chip">
            <span>+25 XP</span>
            <strong>Mission du jour</strong>
          </div>
          <img
            src="/afala-guide.png"
            alt="Aïssatou, guide AFALA, sourit et souhaite la bienvenue"
          />
        </div>
        <div className="hero__progress">
          <div>
            <span>Progression du niveau</span>
            <strong>1 840 / 2 200 XP</strong>
          </div>
          <div className="progress progress--light">
            <i style={{ width: "84%" }} />
          </div>
        </div>
      </section>

      <section className="content-grid">
        <div className="primary-column">
          <div className="section-heading">
            <div>
              <span className="eyebrow">À FAIRE AUJOURD’HUI</span>
              <h2>Ta mission du jour</h2>
            </div>
            <button className="text-button" onClick={() => go("worlds")}>
              Voir les missions <Icon name="arrow" size={18} />
            </button>
          </div>
          <article className="mission-card" onClick={() => go("record")} tabIndex={0}>
            <div className="mission-card__art">
              <span className="mission-number">03</span>
              <div className="sound-rings">
                <Icon name="mic" size={30} />
              </div>
            </div>
            <div className="mission-card__body">
              <div className="mission-meta">
                <span>Soussou</span>
                <span>3 min</span>
                <span>+25 XP</span>
              </div>
              <h3>Salue une personne de ton quartier</h3>
              <p>Observe la situation, puis réponds naturellement avec ta voix.</p>
              <div className="mission-card__footer">
                <div className="progress">
                  <i style={{ width: "40%" }} />
                </div>
                <Button onClick={() => go("record")}>Commencer</Button>
              </div>
            </div>
          </article>
          <div className="section-heading">
            <div>
              <span className="eyebrow">TON AVENTURE</span>
              <h2>Continue ton parcours</h2>
            </div>
            <button className="text-button" onClick={() => go("worlds")}>
              Tous les mondes <Icon name="arrow" size={18} />
            </button>
          </div>
          <div className="world-row">
            {worlds.slice(0, 3).map((world) => (
              <article
                className={`world-mini world-mini--${world.tone}`}
                key={world.id}
                onClick={() => go("worlds")}
                tabIndex={0}
              >
                <div className="world-mini__top">
                  <span>{world.icon}</span>
                  <small>{world.progress}%</small>
                </div>
                <h3>{world.title}</h3>
                <div className="progress">
                  <i style={{ width: `${world.progress}%` }} />
                </div>
              </article>
            ))}
          </div>
        </div>
        <aside className="side-column">
          <div className="streak-card">
            <div className="streak-icon">
              <Icon name="flame" />
            </div>
            <div>
              <span>Série en cours</span>
              <strong>6 jours</strong>
            </div>
            <div className="week-dots">
              {["L", "M", "M", "J", "V", "S", "D"].map((d, i) => (
                <span className={i < 6 ? "done" : ""} key={i}>
                  {i < 6 ? "✓" : d}
                </span>
              ))}
            </div>
          </div>
          <div className="validation-card">
            <div className="card-title">
              <div>
                <span className="eyebrow">COMMUNAUTÉ</span>
                <h3>4 voix à écouter</h3>
              </div>
              <span className="soft-icon">
                <Icon name="volume" />
              </span>
            </div>
            <p>Ton avis aide la communauté à préserver des contributions de qualité.</p>
            <Button variant="secondary" onClick={() => go("validate")}>
              Commencer la validation
            </Button>
          </div>
          <div
            className="rank-card"
            onClick={() => go("leaderboard")}
            onKeyDown={(event) => event.key === "Enter" && go("leaderboard")}
            role="button"
            tabIndex={0}
          >
            <span>Classement de la semaine</span>
            <div>
              <strong># 24</strong>
              <p>Tu as gagné 6 places</p>
            </div>
            <div className="rank-footer">
              <span>680 XP cette semaine</span>
              <Icon name="arrow" size={18} />
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}

function Worlds({
  mode,
  guideId,
  setMode,
  setGuideId,
  startWorld,
  preferencesOpen,
  setPreferencesOpen,
}: {
  mode: ExperienceMode;
  guideId: GuideId;
  setMode: (mode: ExperienceMode) => void;
  setGuideId: (guide: GuideId) => void;
  startWorld: (worldId: string) => void;
  preferencesOpen: boolean;
  setPreferencesOpen: (open: boolean) => void;
}) {
  const modeLabels: Record<ExperienceMode, string> = {
    decouverte: "Découverte",
    equilibre: "Équilibré",
    immersion: "Immersion",
  };
  return (
    <main className="page worlds-page">
      <div className="page-title">
        <div>
          <span className="eyebrow">EXPLORE LA GUINÉE PAR LA VOIX</span>
          <h1>Choisis ton monde</h1>
          <p>Chaque mission est adaptée à ton niveau. Tu peux avancer à ton rythme.</p>
        </div>
        <div className="world-preferences">
          <div>
            <span>Expérience actuelle</span>
            <strong>{modeLabels[mode]}</strong>
          </div>
          <button onClick={() => setPreferencesOpen(true)}>
            <Icon name="user" size={18} /> Personnaliser
          </button>
        </div>
      </div>
      <div className="worlds-grid">
        {worlds.map((world) => (
          <article className={`world-card world-card--${world.tone}`} key={world.id}>
            <div className="world-card__scene">
              <img className="world-background" src={world.image} alt={world.location} />
              <div className="scene-shade" />
              <span className="world-index">MONDE {world.id}</span>
              <span className="world-location">{world.location}</span>
              <div className="world-guide">
                <UserAvatar
                  src={guides[guideId].avatar}
                  name={guides[guideId].name}
                  size="medium"
                />
                <span>{guides[guideId].name}</span>
              </div>
            </div>
            <div className="world-card__content">
              <div className="world-card__title">
                <div>
                  <h2>{world.title}</h2>
                  <p>{world.desc}</p>
                </div>
                <span>{world.levels} niveaux</span>
              </div>
              <div className="world-card__progress">
                <div>
                  <span>Progression</span>
                  <strong>{world.progress}%</strong>
                </div>
                <div className="progress">
                  <i style={{ width: `${world.progress}%` }} />
                </div>
              </div>
              <Button
                onClick={() => startWorld(world.id)}
                variant={world.progress ? "primary" : "secondary"}
              >
                {world.progress ? "Continuer l’aventure" : "Découvrir"}
              </Button>
            </div>
          </article>
        ))}
      </div>
      {preferencesOpen && (
        <div className="preference-overlay" role="presentation">
          <section className="game-preferences" role="dialog" aria-modal="true">
            <header>
              <div>
                <span className="eyebrow">PRÉFÉRENCES DE JEU</span>
                <h2>Une aventure qui te ressemble</h2>
                <p>Tu peux modifier ces choix à tout moment. Aucun monde ne sera bloqué.</p>
              </div>
              <button
                className="icon-button"
                onClick={() => setPreferencesOpen(false)}
                aria-label="Fermer"
              >
                <Icon name="close" />
              </button>
            </header>
            <div className="preference-section">
              <h3>Style d’expérience</h3>
              <div className="mode-options">
                {(
                  [
                    ["decouverte", "Découverte", "Consignes courtes, visuelles et rassurantes"],
                    ["equilibre", "Équilibré", "Situations naturelles et difficulté progressive"],
                    ["immersion", "Immersion", "Dialogues détaillés et contextes plus complexes"],
                  ] as const
                ).map(([id, label, description]) => (
                  <button
                    key={id}
                    className={mode === id ? "selected" : ""}
                    onClick={() => setMode(id)}
                  >
                    <span>{id === "decouverte" ? "01" : id === "equilibre" ? "02" : "03"}</span>
                    <div>
                      <strong>{label}</strong>
                      <small>{description}</small>
                    </div>
                    {mode === id && <Icon name="check" />}
                  </button>
                ))}
              </div>
            </div>
            <div className="preference-section">
              <h3>Choisis ton guide</h3>
              <div className="guide-options">
                {(Object.entries(guides) as [GuideId, (typeof guides)[GuideId]][]).map(
                  ([id, guide]) => (
                    <button
                      key={id}
                      className={guideId === id ? "selected" : ""}
                      onClick={() => setGuideId(id)}
                    >
                      <UserAvatar
                        src={guide.avatar}
                        name={guide.name}
                        size="medium"
                        speaking={guideId === id}
                      />
                      <strong>{guide.name}</strong>
                      <small>{guide.role}</small>
                    </button>
                  ),
                )}
              </div>
            </div>
            <div className="preference-accessibility">
              <Icon name="shield" />
              <div>
                <strong>Animations respectueuses</strong>
                <p>
                  Les mouvements sont automatiquement réduits si ton appareil demande moins
                  d’animations.
                </p>
              </div>
            </div>
            <Button onClick={() => setPreferencesOpen(false)} className="full-button">
              Enregistrer mes préférences
            </Button>
          </section>
        </div>
      )}
    </main>
  );
}

function Waveform({ active = false }: { active?: boolean }) {
  return (
    <div
      className={`waveform ${active ? "waveform--active" : ""}`}
      aria-label={active ? "Enregistrement audio en cours" : "Aperçu de la forme d’onde"}
    >
      {Array.from({ length: 36 }).map((_, i) => (
        <i
          key={i}
          style={{ height: `${18 + ((i * 17) % 58)}%`, animationDelay: `${(i % 8) * 70}ms` }}
        />
      ))}
    </div>
  );
}

function RecordScreen({
  back,
  onRecorded,
  world,
  mode,
  guideId,
}: {
  back: () => void;
  onRecorded: (url: string) => void;
  world: (typeof worlds)[number];
  mode: ExperienceMode;
  guideId: GuideId;
}) {
  const [phase, setPhase] = useState<"prepare" | "ready" | "recording" | "review" | "saved">(
    "prepare",
  );
  const [error, setError] = useState("");
  const [seconds, setSeconds] = useState(0);
  const [audioUrl, setAudioUrl] = useState("");
  const mediaRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef<number | null>(null);
  const guide = guides[guideId];
  const instruction =
    mode === "decouverte"
      ? "Regarde l’image. Dis une phrase simple avec tes propres mots."
      : mode === "immersion"
        ? `${world.context} Formule une réponse complète et naturelle adaptée à cette situation.`
        : `${world.context} Réponds naturellement dans la langue choisie.`;

  useEffect(
    () => () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());
      if (timerRef.current) window.clearInterval(timerRef.current);
    },
    [],
  );

  const askPermission = async () => {
    setError("");
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      setError(
        "Ce navigateur ne permet pas l’enregistrement. Essaie une version récente de Chrome, Safari ou Firefox en connexion sécurisée.",
      );
      return;
    }
    try {
      streamRef.current = await navigator.mediaDevices.getUserMedia({ audio: true });
      setPhase("ready");
    } catch {
      setError(
        "L’accès au microphone est refusé. Autorise AFALA dans les réglages du navigateur, puis réessaie.",
      );
    }
  };

  const startRecording = () => {
    if (!streamRef.current) return;
    const chunks: Blob[] = [];
    const recorder = new MediaRecorder(streamRef.current);
    recorder.ondataavailable = (event) => event.data.size && chunks.push(event.data);
    recorder.onstop = () => {
      const url = URL.createObjectURL(
        new Blob(chunks, { type: recorder.mimeType || "audio/webm" }),
      );
      setAudioUrl(url);
      onRecorded(url);
      setPhase("review");
    };
    mediaRef.current = recorder;
    recorder.start();
    setSeconds(0);
    setPhase("recording");
    timerRef.current = window.setInterval(() => setSeconds((s) => s + 1), 1000);
  };

  const stopRecording = () => {
    mediaRef.current?.stop();
    streamRef.current?.getTracks().forEach((track) => track.stop());
    if (timerRef.current) window.clearInterval(timerRef.current);
  };

  const reset = async () => {
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setAudioUrl("");
    setSeconds(0);
    setPhase("prepare");
    await askPermission();
  };

  return (
    <main className="record-page">
      <header className="game-header">
        <button
          className="icon-button icon-button--light"
          onClick={back}
          aria-label="Quitter la mission"
        >
          <Icon name="close" />
        </button>
        <div className="game-progress">
          <span>MISSION 3 SUR 8</span>
          <div className="progress progress--light">
            <i style={{ width: "38%" }} />
          </div>
        </div>
        <div className="xp-pill">
          <Icon name="star" size={18} /> 1 840 XP
        </div>
      </header>
      <div className="game-stage">
        <div className="game-scene">
          <img className="game-environment" src={world.image} alt={world.location} />
          <div className="game-scene-overlay" />
          <div className="scene-label">{world.location}</div>
          <div className="game-character">
            <UserAvatar
              src={guide.avatar}
              name={guide.name}
              size="large"
              speaking={phase === "prepare"}
            />
            <div className="character-bubble">
              {phase === "prepare"
                ? "Observe la scène, puis écoute la consigne."
                : phase === "recording"
                  ? "Je t’écoute…"
                  : "Prends ton temps."}
            </div>
          </div>
          <div className="character-name">
            <strong>{guide.name}</strong>
            <span>
              {guide.role} · Mode{" "}
              {mode === "decouverte"
                ? "Découverte"
                : mode === "immersion"
                  ? "Immersion"
                  : "Équilibré"}
            </span>
          </div>
        </div>
        <section className="record-panel">
          <div className="record-context">
            <span className="eyebrow">{world.title.toUpperCase()} · SOUSSOU</span>
            <h1>{world.prompt}</h1>
            <p>{instruction}</p>
            <div className="context-note">
              <Icon name="shield" size={18} />
              <span>Ne dis pas ton nom ni d’information personnelle.</span>
            </div>
          </div>
          <div className="recorder">
            {phase === "prepare" && (
              <>
                <div className="mic-orbit">
                  <Icon name="mic" size={42} />
                </div>
                <h2>Prépare ton microphone</h2>
                <p>
                  AFALA a besoin du micro uniquement pendant ta réponse. Rien ne sera envoyé sans ta
                  confirmation.
                </p>
                <Button onClick={askPermission} icon="mic">
                  Autoriser le microphone
                </Button>
                <span className="privacy-line">
                  <Icon name="lock" size={14} /> Tu gardes le contrôle de ton enregistrement
                </span>
              </>
            )}
            {phase === "ready" && (
              <>
                <span className="status-badge status-badge--ready">
                  <i /> Microphone prêt
                </span>
                <Waveform />
                <h2>Quand tu es prêt, appuie sur le bouton</h2>
                <button
                  className="record-button"
                  onClick={startRecording}
                  aria-label="Commencer l’enregistrement"
                >
                  <Icon name="mic" size={40} />
                </button>
                <strong className="record-hint">Appuie pour parler</strong>
              </>
            )}
            {phase === "recording" && (
              <>
                <span className="status-badge status-badge--recording">
                  <i /> Enregistrement en cours
                </span>
                <Waveform active />
                <div className="record-timer">00:{String(seconds).padStart(2, "0")}</div>
                <button
                  className="record-button record-button--stop"
                  onClick={stopRecording}
                  aria-label="Arrêter l’enregistrement"
                >
                  <span />
                </button>
                <strong className="record-hint">Appuie pour terminer</strong>
              </>
            )}
            {phase === "review" && (
              <>
                <span className="status-badge status-badge--ready">
                  <i /> Enregistrement terminé
                </span>
                <Waveform />
                <h2>Écoute ta réponse</h2>
                {audioUrl && (
                  <audio className="audio-native" controls src={audioUrl}>
                    Votre navigateur ne prend pas en charge l’audio.
                  </audio>
                )}
                <div className="review-actions">
                  <Button variant="secondary" icon="redo" onClick={reset}>
                    Recommencer
                  </Button>
                  <Button icon="check" onClick={() => setPhase("saved")}>
                    Confirmer
                  </Button>
                </div>
                <p className="fine-print">
                  Ta contribution ne sera enregistrée sur cet appareil qu’après confirmation.
                </p>
              </>
            )}
            {phase === "saved" && (
              <>
                <div className="success-seal">
                  <Icon name="check" size={38} />
                </div>
                <span className="eyebrow">CONTRIBUTION CONFIRMÉE</span>
                <h2>Merci pour ta voix !</h2>
                <p>
                  L’enregistrement est conservé localement pour ce prototype. Aucun fichier n’a été
                  publié.
                </p>
                <div className="reward-strip">
                  <Icon name="star" />
                  <div>
                    <strong>+25 XP</strong>
                    <span>Mission accomplie</span>
                  </div>
                </div>
                <Button onClick={back}>Continuer l’aventure</Button>
              </>
            )}
            {error && (
              <div className="error-box" role="alert">
                <strong>Microphone indisponible</strong>
                <p>{error}</p>
                <Button variant="secondary" onClick={askPermission}>
                  Réessayer
                </Button>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

function Validation({ localAudio }: { localAudio: string }) {
  const [played, setPlayed] = useState(false);
  const [choice, setChoice] = useState<"correct" | "incorrect" | "skip" | "">("");
  const [confirmed, setConfirmed] = useState(false);
  const playDemo = () => {
    setPlayed(true);
    if (localAudio) {
      const audio = new Audio(localAudio);
      void audio.play();
    } else if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(
        "Ceci est un extrait de démonstration. Aucune contribution réelle n’est chargée.",
      );
      utterance.lang = "fr-FR";
      window.speechSynthesis.speak(utterance);
    }
  };
  if (confirmed)
    return (
      <main className="page validation-page">
        <div className="validation-success">
          <div className="success-seal">
            <Icon name="check" size={38} />
          </div>
          <span className="eyebrow">AVIS ENREGISTRÉ</span>
          <h1>Merci, ton écoute compte.</h1>
          <p>
            Ton avis sera comparé à ceux d’autres personnes. Il ne décide jamais seul du résultat
            final.
          </p>
          <div className="session-stats">
            <div>
              <strong>1</strong>
              <span>voix écoutée</span>
            </div>
            <div>
              <strong>+8</strong>
              <span>XP gagnés</span>
            </div>
            <div>
              <strong>92</strong>
              <span>réputation</span>
            </div>
          </div>
          <Button
            onClick={() => {
              setChoice("");
              setPlayed(false);
              setConfirmed(false);
            }}
          >
            Écouter la suivante
          </Button>
        </div>
      </main>
    );
  return (
    <main className="page validation-page">
      <div className="page-title">
        <div>
          <span className="eyebrow">VALIDATION COMMUNAUTAIRE</span>
          <h1>Écoute avec attention</h1>
          <p>Il n’y a pas toujours une seule façon correcte de s’exprimer.</p>
        </div>
        <div className="validation-count">
          <strong>7 / 10</strong>
          <span>avis maximum</span>
        </div>
      </div>
      <section className="validation-layout">
        <div className="anonymous-card">
          <span className="anon-label">
            <Icon name="shield" size={16} /> Contribution anonyme
          </span>
          <div className={`anon-avatar ${played ? "speaking" : ""}`}>
            <img src="/avatar-4.webp" alt="Avatar anonyme animé pendant la lecture" />
            {played && (
              <span className="avatar-sound" aria-label="Lecture en cours">
                <b />
                <b />
                <b />
              </span>
            )}
          </div>
          <div className="audio-card">
            <div className="audio-card__top">
              <div>
                <span>Extrait audio</span>
                <strong>{localAudio ? "Enregistrement local" : "Démonstration synthétique"}</strong>
              </div>
              <button className="play-circle" onClick={playDemo} aria-label="Écouter l’extrait">
                <Icon name={played ? "volume" : "play"} />
              </button>
            </div>
            <Waveform active={played} />
            <span className="demo-notice">
              {localAudio
                ? "Audio enregistré sur cet appareil"
                : "Aucune voix réelle n’est utilisée dans cette démonstration"}
            </span>
          </div>
        </div>
        <div className="decision-panel">
          <span className="eyebrow">CONSIGNE D’ORIGINE</span>
          <h2>Cette personne devait saluer quelqu’un le matin en soussou.</h2>
          <div className="tip-box">
            <strong>À garder en tête</strong>
            <p>
              Les variantes régionales et les expressions équivalentes peuvent être correctes. Juge
              l’intention, pas l’accent.
            </p>
          </div>
          <h3>La réponse correspond-elle à la consigne&nbsp;?</h3>
          <div className="choice-list">
            <button
              className={choice === "correct" ? "selected correct" : ""}
              disabled={!played}
              onClick={() => setChoice("correct")}
            >
              <span>
                <Icon name="check" />
              </span>
              <div>
                <strong>Oui, c’est correct</strong>
                <small>La réponse accomplit la tâche demandée</small>
              </div>
            </button>
            <button
              className={choice === "incorrect" ? "selected incorrect" : ""}
              disabled={!played}
              onClick={() => setChoice("incorrect")}
            >
              <span>
                <Icon name="close" />
              </span>
              <div>
                <strong>Non, cela ne correspond pas</strong>
                <small>La réponse ne remplit pas la consigne</small>
              </div>
            </button>
            <button
              className={choice === "skip" ? "selected" : ""}
              disabled={!played}
              onClick={() => setChoice("skip")}
            >
              <span>?</span>
              <div>
                <strong>Je ne sais pas</strong>
                <small>Passer sans vote positif ou négatif</small>
              </div>
            </button>
          </div>
          {!played && <p className="listen-first">Écoute l’extrait avant de choisir.</p>}
          <Button onClick={() => setConfirmed(true)} disabled={!choice} className="full-button">
            Confirmer mon avis
          </Button>
          <button className="report-link">Signaler un contenu inapproprié</button>
        </div>
      </section>
    </main>
  );
}

function Profile({ openGamePreferences }: { openGamePreferences: () => void }) {
  return (
    <main className="page profile-page">
      <section className="profile-hero">
        <UserAvatar src="/avatar-1.webp" name="Mamadou" size="large" online />
        <div>
          <span className="eyebrow eyebrow--light">EXPLORATEUR · NIVEAU 8</span>
          <h1>Mamadou K.</h1>
          <p>Contributeur depuis février 2025 · Conakry</p>
        </div>
        <Button variant="secondary">Modifier mon profil</Button>
      </section>
      <div className="stats-grid">
        <article>
          <span>Progression</span>
          <strong>
            1 840 <small>XP</small>
          </strong>
          <div className="progress">
            <i style={{ width: "84%" }} />
          </div>
          <p>360 XP avant le niveau 9</p>
        </article>
        <article>
          <span>Réputation</span>
          <strong>
            92 <small>/ 100</small>
          </strong>
          <p>Fiabilité de tes validations</p>
        </article>
        <article>
          <span>Série actuelle</span>
          <strong>
            6 <small>jours</small>
          </strong>
          <p>Ton meilleur rythme : 14 jours</p>
        </article>
      </div>
      <div className="profile-grid">
        <section className="profile-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">MES LANGUES</span>
              <h2>Langues pratiquées</h2>
            </div>
          </div>
          <div className="language-list">
            <div>
              <span>SO</span>
              <div>
                <strong>Soussou</strong>
                <small>Langue principale · Avancé</small>
              </div>
              <i>68%</i>
            </div>
            <div>
              <span>PU</span>
              <div>
                <strong>Pular</strong>
                <small>Intermédiaire</small>
              </div>
              <i>34%</i>
            </div>
            <div>
              <span>FR</span>
              <div>
                <strong>Français</strong>
                <small>Interface</small>
              </div>
              <i>90%</i>
            </div>
          </div>
        </section>
        <section className="profile-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">IMPACT</span>
              <h2>Mes contributions</h2>
            </div>
          </div>
          <div className="impact-list">
            <div>
              <Icon name="mic" />
              <span>
                <strong>48</strong> enregistrements soumis
              </span>
            </div>
            <div>
              <Icon name="check" />
              <span>
                <strong>126</strong> validations terminées
              </span>
            </div>
            <div>
              <Icon name="trophy" />
              <span>
                <strong>9</strong> succès débloqués
              </span>
            </div>
          </div>
        </section>
      </div>
      <div className="privacy-card">
        <Icon name="shield" />
        <div>
          <strong>Ta voix, tes choix</strong>
          <p>
            Consulte les consentements, l’utilisation de tes enregistrements et tes options de
            suppression.
          </p>
        </div>
        <Button variant="ghost">Gérer ma confidentialité</Button>
      </div>
      <div className="game-settings-card">
        <div className="game-settings-preview">
          <UserAvatar src="/avatar-2.webp" name="Aïssatou" size="medium" speaking />
          <Icon name="play" />
        </div>
        <div>
          <span className="eyebrow">PARAMÈTRES DE JEU</span>
          <h2>Personnalise ton aventure</h2>
          <p>
            Change ton guide, le niveau d’immersion et la complexité des consignes à tout moment.
          </p>
        </div>
        <Button variant="secondary" onClick={openGamePreferences}>
          Modifier mes préférences
        </Button>
      </div>
    </main>
  );
}

const rankingUsers = [
  {
    name: "Aïssatou D.",
    city: "Kindia",
    avatar: "/avatar-2.webp",
    xp: 3280,
    level: 12,
    reputation: 96,
    delta: 2,
    online: true,
  },
  {
    name: "Ibrahima S.",
    city: "Conakry",
    avatar: "/avatar-1.webp",
    xp: 3115,
    level: 11,
    reputation: 94,
    delta: 0,
    online: true,
  },
  {
    name: "M’Mah C.",
    city: "Nzérékoré",
    avatar: "/avatar-4.webp",
    xp: 2980,
    level: 11,
    reputation: 98,
    delta: 4,
    online: false,
  },
  {
    name: "Mamadou K.",
    city: "Conakry",
    avatar: "/avatar-3.webp",
    xp: 1840,
    level: 8,
    reputation: 92,
    delta: 6,
    online: true,
    current: true,
  },
  {
    name: "Boubacar B.",
    city: "Labé",
    avatar: "/avatar-5.webp",
    xp: 1765,
    level: 8,
    reputation: 97,
    delta: -1,
    online: false,
  },
  {
    name: "Nènè F.",
    city: "Kankan",
    avatar: "/avatar-6.webp",
    xp: 1690,
    level: 7,
    reputation: 95,
    delta: 3,
    online: true,
  },
];

function Leaderboard() {
  const [period, setPeriod] = useState<"jour" | "semaine" | "mois">("jour");
  const [language, setLanguage] = useState("Toutes");
  const multipliers = { jour: 1, semaine: 3.4, mois: 8.2 };
  const multiplier = multipliers[period];
  const rankedUsers = rankingUsers.map((user, index) => ({
    ...user,
    xp: Math.round(user.xp * multiplier - index * (period === "jour" ? 0 : 37)),
  }));
  const podium = rankedUsers.slice(0, 3);

  return (
    <main className="page leaderboard-page">
      <section className="leaderboard-hero">
        <div>
          <span className="eyebrow eyebrow--light">CLASSEMENT COMMUNAUTAIRE</span>
          <h1>Les voix qui font avancer la Guinée</h1>
          <p>
            Découvre les joueurs les plus actifs. Le classement encourage la participation, jamais
            l’obligation.
          </p>
        </div>
        <div className="live-update">
          <i />
          Actualisé en direct
          <small>il y a 12 s</small>
        </div>
      </section>

      <div className="ranking-controls">
        <div className="period-tabs" role="tablist" aria-label="Période du classement">
          {(["jour", "semaine", "mois"] as const).map((item) => (
            <button
              key={item}
              role="tab"
              aria-selected={period === item}
              className={period === item ? "active" : ""}
              onClick={() => setPeriod(item)}
            >
              {item === "jour" ? "Aujourd’hui" : item === "semaine" ? "Cette semaine" : "Ce mois"}
            </button>
          ))}
        </div>
        <label className="ranking-filter">
          <span>Langue</span>
          <select value={language} onChange={(event) => setLanguage(event.target.value)}>
            <option>Toutes</option>
            <option>Soussou</option>
            <option>Pular</option>
            <option>Malinké</option>
            <option>Kissi</option>
          </select>
        </label>
      </div>

      <section className="podium" aria-label="Podium">
        {[podium[1], podium[0], podium[2]].map((user, visualIndex) => {
          const rank = visualIndex === 0 ? 2 : visualIndex === 1 ? 1 : 3;
          return (
            <article className={`podium-card podium-card--${rank}`} key={user.name}>
              <div className="podium-rank">{rank}</div>
              <UserAvatar
                src={user.avatar}
                name={user.name}
                size={rank === 1 ? "large" : "medium"}
                online={user.online}
              />
              <strong>{user.name}</strong>
              <span>{user.city}</span>
              <b>{user.xp.toLocaleString("fr-FR")} XP</b>
              <small>Niveau {user.level}</small>
            </article>
          );
        })}
      </section>

      <section className="ranking-board">
        <div className="ranking-board__header">
          <div>
            <span className="eyebrow">CLASSEMENT · {language.toUpperCase()}</span>
            <h2>Les contributeurs du {period}</h2>
          </div>
          <span className="privacy-note">
            <Icon name="shield" size={16} /> Affichage public contrôlable
          </span>
        </div>
        <div className="ranking-list">
          <div className="ranking-row ranking-row--labels">
            <span>Rang</span>
            <span>Joueur</span>
            <span>Niveau</span>
            <span>Réputation</span>
            <span>Progression</span>
            <span>XP</span>
          </div>
          {rankedUsers.map((user, index) => (
            <article
              className={`ranking-row ${user.current ? "ranking-row--current" : ""}`}
              key={user.name}
            >
              <div className="rank-number">
                <strong>#{index + 1}</strong>
                {user.delta !== 0 && (
                  <small className={user.delta > 0 ? "up" : "down"}>
                    {user.delta > 0 ? "↑" : "↓"} {Math.abs(user.delta)}
                  </small>
                )}
              </div>
              <div className="ranking-user">
                <UserAvatar src={user.avatar} name={user.name} size="small" online={user.online} />
                <div>
                  <strong>
                    {user.name} {user.current && <em>Vous</em>}
                  </strong>
                  <span>{user.city}</span>
                </div>
              </div>
              <span className="level-pill">Niv. {user.level}</span>
              <div className="reputation-score">
                <Icon name="shield" size={16} /> {user.reputation}
              </div>
              <div className="mini-trend" aria-label="Progression récente">
                {[35, 48, 43, 62, 56, 78, 92].map((height, barIndex) => (
                  <i key={barIndex} style={{ height: `${height}%` }} />
                ))}
              </div>
              <strong className="xp-score">{user.xp.toLocaleString("fr-FR")} XP</strong>
            </article>
          ))}
        </div>
      </section>
      <p className="ranking-disclaimer">
        Les profils mineurs sont masqués par défaut. Chaque joueur peut choisir de ne pas apparaître
        publiquement.
      </p>
    </main>
  );
}

function Welcome({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0);
  const content = [
    {
      tag: "BIENVENUE DANS AFALA",
      title: "Ta voix fait vivre nos langues.",
      text: "Joue, parle et contribue à préserver la richesse linguistique de la Guinée.",
      action: "Découvrir AFALA",
    },
    {
      tag: "CHOISIS TON AVENTURE",
      title: "Quelle langue veux-tu pratiquer ?",
      text: "Tu pourras en ajouter d’autres à tout moment.",
      action: "Continuer",
    },
    {
      tag: "UNE EXPÉRIENCE POUR TOI",
      title: "Comment veux-tu participer ?",
      text: "Tes choix adaptent les missions, jamais ton accès aux mondes.",
      action: "Entrer dans AFALA",
    },
  ];
  const current = content[step];
  return (
    <div className="welcome">
      <div className="welcome__brand">
        <Brand />
      </div>
      <div className="welcome__visual">
        <img src="/afala-guide.png" alt="Aïssatou, guide AFALA" />
        <div className="welcome-quote">« Ensemble, faisons entendre toutes les générations. »</div>
      </div>
      <section className="welcome__panel">
        <div className="stepper">
          {[0, 1, 2].map((i) => (
            <i key={i} className={i <= step ? "active" : ""} />
          ))}
        </div>
        <span className="eyebrow">{current.tag}</span>
        <h1>{current.title}</h1>
        <p>{current.text}</p>
        {step === 1 && (
          <div className="language-options">
            <button className="selected">
              <span>SO</span>
              <div>
                <strong>Soussou</strong>
                <small>Je souhaite parler et écouter</small>
              </div>
              <Icon name="check" />
            </button>
            <button>
              <span>PU</span>
              <div>
                <strong>Pular / Poular</strong>
                <small>Je souhaite découvrir</small>
              </div>
            </button>
            <button>
              <span>MN</span>
              <div>
                <strong>Malinké / Maninka</strong>
                <small>Je souhaite découvrir</small>
              </div>
            </button>
            <button>
              <span>KI</span>
              <div>
                <strong>Kissi</strong>
                <small>Je souhaite découvrir</small>
              </div>
            </button>
          </div>
        )}
        {step === 2 && (
          <div className="preference-options">
            <button className="selected">
              <Icon name="play" />
              <span>
                <strong>Jouer et progresser</strong>
                <small>Des missions adaptées à mon niveau</small>
              </span>
            </button>
            <button>
              <Icon name="mic" />
              <span>
                <strong>Partager ma voix</strong>
                <small>Avec mon accord à chaque contribution</small>
              </span>
            </button>
            <button>
              <Icon name="check" />
              <span>
                <strong>Écouter et valider</strong>
                <small>Aider la communauté avec bienveillance</small>
              </span>
            </button>
          </div>
        )}
        <Button onClick={() => (step < 2 ? setStep(step + 1) : onDone())}>{current.action}</Button>
        <button className="skip-button" onClick={onDone}>
          Passer pour le moment
        </button>
        <p className="consent-copy">
          En continuant, tu découvriras les options de confidentialité avant tout enregistrement.
        </p>
      </section>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [onboarded, setOnboarded] = useState(
    () => localStorage.getItem("afala-onboarded") === "yes",
  );
  const [localAudio, setLocalAudio] = useState("");
  const [selectedWorldId, setSelectedWorldId] = useState("01");
  const [experienceMode, setExperienceMode] = useState<ExperienceMode>(
    () => (localStorage.getItem("afala-experience-mode") as ExperienceMode) || "equilibre",
  );
  const [guideId, setGuideId] = useState<GuideId>(
    () => (localStorage.getItem("afala-guide") as GuideId) || "aissatou",
  );
  const [gamePreferencesOpen, setGamePreferencesOpen] = useState(false);
  const selectedWorld = worlds.find((world) => world.id === selectedWorldId) || worlds[0];
  const updateMode = (mode: ExperienceMode) => {
    setExperienceMode(mode);
    localStorage.setItem("afala-experience-mode", mode);
  };
  const updateGuide = (guide: GuideId) => {
    setGuideId(guide);
    localStorage.setItem("afala-guide", guide);
  };
  const startWorld = (worldId: string) => {
    setSelectedWorldId(worldId);
    setScreen("record");
  };
  const finishOnboarding = () => {
    localStorage.setItem("afala-onboarded", "yes");
    setOnboarded(true);
  };
  if (!onboarded) return <Welcome onDone={finishOnboarding} />;
  if (screen === "record")
    return (
      <RecordScreen
        back={() => setScreen("worlds")}
        onRecorded={setLocalAudio}
        world={selectedWorld}
        mode={experienceMode}
        guideId={guideId}
      />
    );
  return (
    <div className="app-shell">
      <AppHeader onProfile={() => setScreen("profile")} />
      <div className="desktop-rail">
        <Brand compact />
        {(["home", "worlds", "validate", "leaderboard", "profile"] as Screen[]).map((item) => (
          <button
            key={item}
            className={screen === item ? "active" : ""}
            onClick={() => setScreen(item)}
            aria-label={item}
          >
            <Icon
              name={
                item === "home"
                  ? "home"
                  : item === "worlds"
                    ? "play"
                    : item === "validate"
                      ? "check"
                      : item === "leaderboard"
                        ? "trophy"
                        : "user"
              }
            />
          </button>
        ))}
      </div>
      {screen === "home" && <Home go={setScreen} />}
      {screen === "worlds" && (
        <Worlds
          mode={experienceMode}
          guideId={guideId}
          setMode={updateMode}
          setGuideId={updateGuide}
          startWorld={startWorld}
          preferencesOpen={gamePreferencesOpen}
          setPreferencesOpen={setGamePreferencesOpen}
        />
      )}
      {screen === "validate" && <Validation localAudio={localAudio} />}
      {screen === "leaderboard" && <Leaderboard />}
      {screen === "profile" && (
        <Profile
          openGamePreferences={() => {
            setGamePreferencesOpen(true);
            setScreen("worlds");
          }}
        />
      )}
      <BottomNav screen={screen} setScreen={setScreen} />
    </div>
  );
}

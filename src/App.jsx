import { useState } from "react";

const sections = [
  {
    es: `Nadie llega a esa playa por accidente.\n\nEso es lo que nadie les dijo.\nY aun así, era lo único que importaba.`,
    en: `No one arrives at that beach by accident.\n\nThat's what no one told them.\nAnd yet, it was the only thing that mattered.`
  },
  {
    es: `Ella llegó un martes que no significaba nada.\nO eso se repetía, como si decirlo lo hiciera verdad.\n\nEn realidad, había elegido ese día para no celebrar su cumpleaños.\n\nTraía una maleta ligera\ny una decisión pesada.\n\nNo le dijo a nadie a dónde iba.\nNi cuánto tiempo se quedaría.\n\nPorque ni ella lo sabía.`,
    en: `She arrived on a Tuesday that meant nothing.\nOr so she kept telling herself, as if saying it made it true.\n\nIn truth, she had chosen that day to avoid celebrating her birthday.\n\nShe carried a light suitcase\nand a heavy decision.\n\nShe didn't tell anyone where she was going.\nOr how long she would stay.\n\nBecause she didn't know either.`
  },
  {
    es: `La cabaña olía a madera vieja y sal.\n\nHabía una hamaca colgada entre dos columnas,\ncomo si no estuviera ahí por casualidad.\n\nSe sentó esa primera tarde.\n\nY por primera vez en mucho tiempo,\nno hizo nada.\n\nSolo respiró.\n\nY con la yema de los dedos, siguió las líneas del tatuaje en su muñeca.`,
    en: `The cabin smelled of old wood and salt.\n\nA hammock hung between two columns,\nas if it had been placed there on purpose.\n\nShe sat down that first afternoon.\n\nAnd for the first time in a long while,\nshe did nothing.\n\nShe just breathed.\n\nAnd with her fingertips, she traced the lines of the tattoo on her wrist.`
  },
  {
    es: `Él llegó el viernes.\nEl día que ella cumplía años.\n\nTraía un cansancio que no se quitaba durmiendo.\n\nPidió una cabaña sin preguntar el precio,\nsin negociar,\nsin pensar en quedarse.\n\nEsa noche caminó hasta la orilla del mar\ny miró el cielo\ncomo si esperara que algo regresara.\n\nNo regresó.`,
    en: `He arrived on Friday.\nThe day of her birthday.\n\nHe carried a weariness that sleep couldn't fix.\n\nHe asked for a cabin without asking the price,\nwithout negotiating,\nwithout thinking about staying.\n\nThat night he walked to the water's edge\nand looked at the sky\nas if he expected something to return.\n\nNothing returned.`
  },
  {
    es: `Se encontraron en una clase de surf.\n\nAmbos eran malos.\nAmbos demasiado tercos para rendirse.\n\n—No es tan difícil —dijo él, después de caer.\n—Claro que no —respondió ella, tragando agua salada.\n\nSe rieron.\n\nY algo, muy pequeño, empezó a acomodarse.`,
    en: `They met in a surf class.\n\nBoth of them were bad.\nBoth of them too stubborn to quit.\n\n"It's not that hard," he said, after falling.\n"Of course not," she replied, swallowing salt water.\n\nThey laughed.\n\nAnd something, very small, began to settle.`
  },
  {
    es: `Sin buscarse, empezaron a coincidir.\n\nEn la hamaca.\nEn las clases de surf.\nEn la arena.\nEn silencios que no incomodaban.\n\nNo hablaron de sus vidas al principio.\n\nHablaron de cosas que no importaban:\nel viento,\nel sabor del café,\nlos cambios de color del mar.\n\nHasta que un día, sin aviso, ella preguntó:\n\n—¿Hace cuánto que no te sientes bien?\n\nEl oleaje cambió.\n\nNada dramático.\nSolo distinto.\n\nÉl no respondió de inmediato.\n\nPero no se fue.`,
    en: `Without seeking each other out, they began to coincide.\n\nAt the hammock.\nIn the surf classes.\nOn the sand.\nIn silences that didn't bother either of them.\n\nThey didn't talk about their lives at first.\n\nThey talked about things that didn't matter:\nthe wind,\nthe taste of coffee,\nthe way the sea changed color.\n\nUntil one day, without warning, she asked:\n\n"How long has it been since you've felt okay?"\n\nThe surf shifted.\n\nNothing dramatic.\nJust different.\n\nHe didn't answer right away.\n\nBut he didn't leave.`
  },
  {
    es: `El pescador apareció como si siempre hubiera estado ahí.\n\nNadie sabía su nombre.\nPero todos lo escuchaban.\n\n—Ese bote no se renta —dijo—. Se presta… a quien sabe valorarlo.\n\nEn el costado, con pintura gastada, se leía:\n\nLa Estrella del Dragón.\n\n—¿Por qué se llama así? —preguntó ella.\n\nEl pescador sonrió pícaramente, la sonrisa de alguien que no está dispuesto a dar explicaciones.\n\n—Porque hay gente que arde…\ny gente que guía.\n\nY se fue.`,
    en: `The fisherman appeared as if he'd always been there.\n\nNo one knew his name.\nBut everyone listened to him.\n\n"That boat isn't rented," he said. "It's lent... to those who know how to value it."\n\nAlong the side, in worn paint, it read:\n\nLa Estrella del Dragón.\n\n"Why is it called that?" she asked.\n\nThe fisherman smiled — the sly smile of someone with no intention of explaining himself.\n\n"Because there are people who burn...\nand people who guide."\n\nAnd he walked away.`
  },
  {
    es: `Subieron al bote al día siguiente.\n\nNo pescaron nada.\n\nPero hablaron. Hablaron de cosas que dolían menos al compartirlas en voz alta.\n\nDe una llamada que nunca se devolvió.\nDe infancias difíciles.\nDe una silla vacía.\nDe amores que no supieron quedarse.\nDe hijos que crecieron mientras ellos intentaban no romperse.\n\nNo se consolaron.\nNo se prometieron nada.\n\nSolo se entendieron.`,
    en: `They got in the boat the next day.\n\nThey didn't catch anything.\n\nBut they talked. They talked about things that hurt a little less when spoken out loud.\n\nA call that was never returned.\nDifficult childhoods.\nAn empty chair.\nLoves that didn't know how to stay.\nChildren who grew up while they tried not to fall apart.\n\nThey didn't console each other.\nThey didn't promise each other anything.\n\nThey just understood each other.`
  },
  {
    es: `La libreta apareció en la cabaña de él.\n\nNo recordaba haberla dejado ahí.\n\nTenía páginas escritas con una letra que no reconocía.\nO tal vez sí.\n\nHablaba de dos personas que llegaban a una playa.\nQue aprendían a surfear.\nQue se encontraban en una hamaca.\n\nQue se iban.\n\nHabía partes que ya habían pasado.\nY otras que no.\n\nEn una página, una frase:\n\n"La cascada aparece cuando dejas de huir."`,
    en: `The notebook appeared in his cabin.\n\nHe didn't remember leaving it there.\n\nIt had pages written in handwriting he didn't recognize.\nOr maybe he did.\n\nIt spoke of two people arriving at a beach.\nWho learned to surf.\nWho found each other at a hammock.\n\nWho left.\n\nSome parts had already happened.\nOthers hadn't yet.\n\nOn one page, a single line:\n\n"The waterfall appears when you stop running."`
  },
  {
    es: `El tiempo empezó a doblarse.\n\nUna conversación ocurrió dos veces.\n\nLa primera:\n\n—No me voy a quedar.\n\nLa segunda:\n\n—No sé si pueda irme.\n\nÉl no supo cuál había sido real.\n\nTal vez las dos.`,
    en: `Time began to bend.\n\nA conversation happened twice.\n\nThe first time:\n\n"I'm not going to stay."\n\nThe second time:\n\n"I don't know if I can leave."\n\nHe couldn't tell which one had been real.\n\nMaybe both.`
  },
  {
    es: `Las tortugas nacieron una noche sin aviso.\n\nPequeñas. Torpes. Insistentes.\n\n—Las que llegan al mar… no son las más fuertes —dijo el pescador—.\nSon las que no regresan.\n\nElla las vio avanzar.\n\n—Creo que me voy a quedar un poco más —susurró.\n\nEl sonrío y su sonrisa iluminó sus ojos, llenando de ternura el corazón de ella.\n\nEl mar se suavizó.`,
    en: `The turtles were born one night without warning.\n\nSmall. Clumsy. Relentless.\n\n"The ones that reach the sea... aren't the strongest," said the fisherman.\n"They're the ones who don't turn back."\n\nShe watched them move forward.\n\n"I think I'll stay a little longer," she whispered.\n\nHe smiled, and his smile lit up her eyes, filling her heart with tenderness.\n\nThe sea softened.`
  },
  {
    es: `Pero no todo lo que crece… se queda.\n\nEl miedo llegó sin hacer ruido.\n\n—No quiero volver a perder —dijo él una noche, en la hamaca.\n\nElla guardó silencio.\n\nPorque lo entendía demasiado bien.`,
    en: `But not everything that grows... stays.\n\nFear arrived without making a sound.\n\n"I don't want to lose again," he said one night, in the hammock.\n\nShe said nothing.\n\nBecause she understood it too well.`
  },
  {
    es: `La tormenta llegó el mismo día que ella decidió irse.\n\n—Esto no va a durar —dijo.\n\nNo hubo despedida.\nNo hubo promesas.\n\nSolo distancia.\n\nElla caminó bajo la lluvia,\nsin rumbo,\npero sintiendo que algo la llamaba.\n\nÉl salió a buscarla.\n\nNo porque supiera dónde encontrarla.\n\nSino porque quedarse quieto dolía más.`,
    en: `The storm came the same day she decided to leave.\n\n"This isn't going to last," she said.\n\nThere was no goodbye.\nNo promises.\n\nOnly distance.\n\nShe walked into the rain,\nwithout direction,\nbut feeling that something was calling her.\n\nHe went out to find her.\n\nNot because he knew where she'd be.\n\nBut because staying still hurt more.`
  },
  {
    es: `La cascada apareció de pronto.\n\nPrimero para ella.\n\nSe sentó.\nY por fin entendió:\n\nNo era miedo a perder.\nEra miedo a volver a sentir.`,
    en: `The waterfall appeared suddenly.\n\nFirst for her.\n\nShe sat down.\nAnd finally understood:\n\nIt wasn't fear of losing.\nIt was fear of feeling again.`
  },
  {
    es: `Él llegó poco después.\n\nNo explicó nada.\nNo preguntó nada.\n\nSe sentó a su lado.\n\nEl agua caía con la misma calma\ncon la que algo dentro de ellos dejaba de resistirse.`,
    en: `He arrived shortly after.\n\nHe didn't explain anything.\nHe didn't ask anything.\n\nHe sat down beside her.\n\nThe water fell with the same calm\nwith which something inside them stopped resisting.`
  },
  {
    es: `—¿Crees que esto dure? —preguntó ella.\n\nÉl la miró.\nNo miró al futuro.\nNo miró al pasado.\n\n—No lo sé —dijo—.\nPero ya no creo que importe.`,
    en: `"Do you think this will last?" she asked.\n\nHe looked at her.\nNot toward the future.\nNot toward the past.\n\n"I don't know," he said.\n"But I don't think it matters anymore."`
  },
  {
    es: `Días después, el pescador los vio caminar juntos por la playa.\n\n—Por fin lo entendieron —dijo.\n\n—¿Qué cosa? —preguntó él.\n\nEl pescador sonrió.\n\n—Que no se trata de quedarse…\nse trata de dejar de huir.`,
    en: `Days later, the fisherman saw them walking together along the beach.\n\n"They finally understood," he said.\n\n"Understood what?" he asked.\n\nThe fisherman smiled.\n\n"It's not about staying...\nit's about stopping running away."`
  },
  {
    es: `Una mañana, mientras preparaba café, él abrió la libreta.\n\nHabía una última página.\n\nNo estaba en blanco.\n\nDecía:\n\n"Esta vez, se quedaron sin prometer quedarse."`,
    en: `One morning, while making coffee, he opened the notebook.\n\nThere was one last page.\n\nIt wasn't blank.\n\nIt said:\n\n"This time, they stayed without promising to stay."`
  },
  {
    es: `El mar estaba tranquilo.\nLa hamaca se movía con el viento.\nEl bote seguía ahí.\n\nY por primera vez…\n\nninguno de los dos necesitaba saber qué pasaría después.\n\n⸻\n\nY tal vez…\nnadie se queda en esa playa por casualidad tampoco.`,
    en: `The sea was calm.\nThe hammock swayed with the wind.\nThe boat was still there.\n\nAnd for the first time...\n\nneither of them needed to know what would happen next.\n\n⸻\n\nAnd maybe...\nno one stays at that beach by accident either.`
  }
];

const keyVocab = [
  { es: "la playa", en: "the beach" },
  { es: "la maleta", en: "the suitcase" },
  { es: "la hamaca", en: "the hammock" },
  { es: "la cabaña", en: "the cabin" },
  { es: "el oleaje", en: "the surf / the waves" },
  { es: "el pescador", en: "the fisherman" },
  { es: "la libreta", en: "the notebook" },
  { es: "la cascada", en: "the waterfall" },
  { es: "el cansancio", en: "the weariness / exhaustion" },
  { es: "quedarse", en: "to stay" },
  { es: "irse", en: "to leave / to go" },
  { es: "huir", en: "to run away / to flee" },
  { es: "arder", en: "to burn" },
  { es: "guiar", en: "to guide" },
  { es: "rendirse", en: "to give up" },
  { es: "coincidir", en: "to coincide / to meet by chance" },
];

export default function BilingualStory() {
  const [mode, setMode] = useState("both");
  const [current, setCurrent] = useState(0);
  const [showVocab, setShowVocab] = useState(false);

  const go = (dir) => {
    setCurrent(c => Math.max(0, Math.min(sections.length - 1, c + dir)));
  };

  const formatText = (text) =>
    text.split("\n").map((line, i) => (
      <span key={i}>
        {line}
        <br />
      </span>
    ));

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f5f0e8",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      color: "#2c2416",
      padding: "0",
      position: "relative",
      overflow: "hidden"
    }}>
      <div style={{
        position: "fixed", inset: 0, opacity: 0.03,
        backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='4'%3E%3Ccircle cx='1' cy='1' r='1' fill='%23000'/%3E%3C/svg%3E\")",
        pointerEvents: "none", zIndex: 0
      }} />

      <div style={{
        textAlign: "center",
        padding: "2rem 1rem 1rem",
        borderBottom: "1px solid #c8b89a",
        position: "relative", zIndex: 1
      }}>
        <div style={{ fontSize: "0.7rem", letterSpacing: "0.25em", color: "#9a7c5a", textTransform: "uppercase", marginBottom: "0.4rem" }}>
          El Dragón y la Estrella
        </div>
        <div style={{ fontSize: "0.65rem", letterSpacing: "0.15em", color: "#b8a07a" }}>
          by Alex — bilingual reader
        </div>

        <div style={{ display: "flex", justifyContent: "center", gap: "0.5rem", marginTop: "1rem" }}>
          {[["both", "ES + EN"], ["es", "Solo ES"], ["en", "Solo EN"]].map(([val, label]) => (
            <button key={val} onClick={() => setMode(val)} style={{
              padding: "0.3rem 0.8rem",
              fontSize: "0.65rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              border: "1px solid",
              borderColor: mode === val ? "#8b6a3e" : "#c8b89a",
              background: mode === val ? "#8b6a3e" : "transparent",
              color: mode === val ? "#f5f0e8" : "#8b6a3e",
              cursor: "pointer",
              borderRadius: "2px",
              transition: "all 0.2s"
            }}>{label}</button>
          ))}
          <button onClick={() => setShowVocab(v => !v)} style={{
            padding: "0.3rem 0.8rem",
            fontSize: "0.65rem",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            border: "1px solid",
            borderColor: showVocab ? "#4a7c59" : "#c8b89a",
            background: showVocab ? "#4a7c59" : "transparent",
            color: showVocab ? "#f5f0e8" : "#4a7c59",
            cursor: "pointer",
            borderRadius: "2px",
            transition: "all 0.2s"
          }}>Vocab</button>
        </div>
      </div>

      {showVocab && (
        <div style={{
          background: "#ede6d6",
          borderBottom: "1px solid #c8b89a",
          padding: "1rem 2rem",
          position: "relative", zIndex: 1
        }}>
          <div style={{ fontSize: "0.6rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#9a7c5a", marginBottom: "0.75rem" }}>
            Key Vocabulary
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            {keyVocab.map(({ es, en }) => (
              <div key={es} style={{
                background: "#f5f0e8",
                border: "1px solid #c8b89a",
                borderRadius: "2px",
                padding: "0.25rem 0.6rem",
                fontSize: "0.72rem"
              }}>
                <span style={{ color: "#2c2416", fontStyle: "italic" }}>{es}</span>
                <span style={{ color: "#9a7c5a", margin: "0 0.3rem" }}>—</span>
                <span style={{ color: "#5a4a30" }}>{en}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{
        height: "2px",
        background: "#e0d4be",
        position: "relative", zIndex: 1
      }}>
        <div style={{
          height: "100%",
          background: "#8b6a3e",
          width: `${((current + 1) / sections.length) * 100}%`,
          transition: "width 0.3s ease"
        }} />
      </div>

      <div style={{
        textAlign: "center",
        padding: "0.6rem",
        fontSize: "0.6rem",
        letterSpacing: "0.15em",
        color: "#b8a07a",
        position: "relative", zIndex: 1
      }}>
        {current + 1} / {sections.length}
      </div>

      <div style={{
        maxWidth: "900px",
        margin: "0 auto",
        padding: "1rem 1.5rem 6rem",
        position: "relative", zIndex: 1
      }}>
        {mode === "both" ? (
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "2rem",
            alignItems: "start"
          }}>
            <div style={{ borderRight: "1px solid #d4c4a8", paddingRight: "2rem" }}>
              <div style={{
                fontSize: "0.55rem", letterSpacing: "0.2em", textTransform: "uppercase",
                color: "#9a7c5a", marginBottom: "1rem"
              }}>Español</div>
              <p style={{ lineHeight: "1.9", fontSize: "0.95rem", margin: 0, fontStyle: "italic" }}>
                {formatText(sections[current].es)}
              </p>
            </div>
            <div>
              <div style={{
                fontSize: "0.55rem", letterSpacing: "0.2em", textTransform: "uppercase",
                color: "#9a7c5a", marginBottom: "1rem"
              }}>English</div>
              <p style={{ lineHeight: "1.9", fontSize: "0.95rem", margin: 0, color: "#5a4a30" }}>
                {formatText(sections[current].en)}
              </p>
            </div>
          </div>
        ) : (
          <div style={{ maxWidth: "520px", margin: "0 auto" }}>
            <div style={{
              fontSize: "0.55rem", letterSpacing: "0.2em", textTransform: "uppercase",
              color: "#9a7c5a", marginBottom: "1rem", textAlign: "center"
            }}>
              {mode === "es" ? "Español" : "English"}
            </div>
            <p style={{
              lineHeight: "1.9", fontSize: "1rem", margin: 0,
              fontStyle: mode === "es" ? "italic" : "normal",
              color: mode === "es" ? "#2c2416" : "#5a4a30"
            }}>
              {formatText(sections[current][mode])}
            </p>
          </div>
        )}
      </div>

      <div style={{
        position: "fixed",
        bottom: 0, left: 0, right: 0,
        background: "linear-gradient(transparent, #f5f0e8 40%)",
        padding: "1.5rem 2rem 1.5rem",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "1.5rem",
        zIndex: 10
      }}>
        <button onClick={() => go(-1)} disabled={current === 0} style={{
          width: "40px", height: "40px",
          border: "1px solid #c8b89a",
          background: current === 0 ? "transparent" : "#8b6a3e",
          color: current === 0 ? "#c8b89a" : "#f5f0e8",
          cursor: current === 0 ? "default" : "pointer",
          fontSize: "1rem",
          borderRadius: "2px",
          transition: "all 0.2s"
        }}>←</button>

        <div style={{ display: "flex", gap: "0.3rem", flexWrap: "wrap", maxWidth: "300px", justifyContent: "center" }}>
          {sections.map((_, i) => (
            <div
              key={i}
              onClick={() => setCurrent(i)}
              style={{
                width: i === current ? "16px" : "6px",
                height: "6px",
                borderRadius: "3px",
                background: i === current ? "#8b6a3e" : i < current ? "#c8b89a" : "#ddd0bc",
                cursor: "pointer",
                transition: "all 0.25s"
              }}
            />
          ))}
        </div>

        <button onClick={() => go(1)} disabled={current === sections.length - 1} style={{
          width: "40px", height: "40px",
          border: "1px solid #c8b89a",
          background: current === sections.length - 1 ? "transparent" : "#8b6a3e",
          color: current === sections.length - 1 ? "#c8b89a" : "#f5f0e8",
          cursor: current === sections.length - 1 ? "default" : "pointer",
          fontSize: "1rem",
          borderRadius: "2px",
          transition: "all 0.2s"
        }}>→</button>
      </div>
    </div>
  );
}

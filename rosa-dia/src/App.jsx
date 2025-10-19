import React, { useState, useEffect, useRef } from "react";
// Importar imágenes y canciones locales usando import.meta.glob
// Ordenar amigas por nombre de archivo (1.jpg, 2.jpg, ..., 17.jpg)
const amigasFiles = [
  "1.jpg",
  "2.jpg",
  "3.jpg",
  "4.jpg",
  "5.jpg",
  "6.jpg",
  "7.jpg",
  "8.jpg",
  "9.jpg",
  "10.jpg",
  "11.jpg",
  "12.jpg",
  "13.jpg",
  "14.jpg",
  "15.jpg",
  "16.jpg",
  "17.jpg",
];
const AMIGAS_IMAGES_MAP = import.meta.glob("./assets/amigas/*.jpg", {
  eager: true,
});
const AMIGAS_IMAGES = amigasFiles.map(
  (f) => AMIGAS_IMAGES_MAP[`./assets/amigas/${f}`]?.default
);
// Ordenar hijo por nombre de archivo
const hijoFiles = [
  "emi1.jpg",
  "emi2.jpg",
  "emi3.jpg",
  "emi4.jpg",
  "emi5.jpg",
  "emi6.jpg",
  "emi7.jpg",
];
const HIJO_IMAGES_MAP = import.meta.glob("./assets/hijo/*.jpg", {
  eager: true,
});
const HIJO_IMAGES = hijoFiles.map(
  (f) => HIJO_IMAGES_MAP[`./assets/hijo/${f}`]?.default
);
const MUSIC_FILES = import.meta.glob("./assets/canciones/*.m4a", {
  eager: true,
});
const MUSIC_TRACKS = [
  {
    performer: "V",
    title: "Christmas Tree",
    album: "Our Beloved Summer OST",
    file: MUSIC_FILES["./assets/canciones/V - Christmas Tree.m4a"].default,
  },
  {
    performer: "BTS",
    title: "Answer: Love Myself",
    album: "Love Yourself: Answer",
    file: MUSIC_FILES["./assets/canciones/BTS - Answer ; Love Myself.m4a"]
      .default,
  },
  {
    performer: "V",
    title: "Winter Bear",
    album: "Solo Track",
    file: MUSIC_FILES["./assets/canciones/V - Winter Bear.m4a"].default,
  },
  {
    performer: "Jungkook",
    title: "Hate You",
    album: "GOLDEN",
    file: MUSIC_FILES["./assets/canciones/Jung Kook - Hate You.m4a"].default,
  },
  {
    performer: "Jin",
    title: "Yours",
    album: "Jirisan OST",
    file: MUSIC_FILES["./assets/canciones/Jin - Yours.m4a"].default,
  },
  {
    performer: "Jin",
    title: "The Astronaut",
    album: "Solo Single",
    file: MUSIC_FILES["./assets/canciones/Jin - The Astronaut.m4a"].default,
  },
  {
    performer: "BTS",
    title: "Life Goes On",
    album: "BE",
    file: MUSIC_FILES["./assets/canciones/BTS - Life Goes On.m4a"].default,
  },
  {
    performer: "BTS",
    title: "The Truth Untold",
    album: "Love Yourself: Tear",
    file: MUSIC_FILES["./assets/canciones/BTS - The Truth Untold.m4a"].default,
  },
  {
    performer: "V",
    title: "Scenery",
    album: "Solo Track",
    file: MUSIC_FILES["./assets/canciones/V - Scenery.m4a"].default,
  },
  {
    performer: "Agust D",
    title: "AMYGDALA",
    album: "D-DAY",
    file: MUSIC_FILES["./assets/canciones/Agust D  - AMYGDALA.m4a"].default,
  },
];
// Ordenar BTS por nombre de archivo
const btsFiles = [
  "mamaJHope.png",
  "mamaJimin.png",
  "mamaJin.png",
  "mamaJungKook.png",
  "mamaRM.png",
  "mamaSuga.png",
  "mamaV.png",
  "mamaWangYibo.png",
  "mamaXiaoZhan.png",
];
const BTS_IMAGES_MAP = import.meta.glob("./assets/bts/*.png", { eager: true });
const BTS_IMAGES = btsFiles.map(
  (f) => BTS_IMAGES_MAP[`./assets/bts/${f}`]?.default
);
// Ordenar commentsIcons por nombre de archivo
const commentsFiles = [
  "j-hope.jpg",
  "jimin.jpg",
  "Jin.jpg",
  "jung kook.jpg",
  "RM.jpg",
  "Suga.jpg",
  "V.jpg",
  "wang yibo.webp",
  "xiao zhan.webp",
];
const COMMENTS_ICONS_MAP = {
  ...import.meta.glob("./assets/commentsIcons/*.jpg", { eager: true }),
  ...import.meta.glob("./assets/commentsIcons/*.webp", { eager: true }),
};
const COMMENTS_ICONS = commentsFiles.map(
  (f) => COMMENTS_ICONS_MAP[`./assets/commentsIcons/${f}`]?.default
);
const MASCOTAS_IMAGES = Object.values(
  import.meta.glob("./assets/mascotas/*.jpg", { eager: true })
).map((m) => m.default);
import {
  Heart,
  Star,
  Send,
  PawPrint,
  Smile,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Music,
} from "lucide-react";

// Datos para la sección "Fotos Juntos"
const FOTOS_JUNTOS_IMAGES = HIJO_IMAGES.map((img, i) => ({
  id: i + 1,
  url: img,
  rotation: `${(i % 2 === 0 ? 2 : -2) + i * 0.5}deg`,
}));

// Datos para la sección de Amigas
const FRIEND_PHOTOS = AMIGAS_IMAGES.map((img, i) => ({
  id: i + 1,
  url: img,
  rotation: `${(i % 2 === 0 ? -1 : 1) * (1 + i * 0.2)}deg`,
}));

const FRIEND_WORDS = [
  "Como",
  "Sera",
  "Que",
  "Te",
  "Haces",
  "Querer",
  "Que",
  "Yo",
  "Queria",
  "Poner",
  "Unas",
  "Cuantas",
  "Fotos",
  "Y",
  "Terminaron",
  "Siendo",
  "Diecisiete",
];

// Fans número 1 (corregido según nombres de archivo y relaciones)
const FAN_PHOTOS_POLAROID = [
  { id: 1, url: BTS_IMAGES[1], rotation: "3deg", sectionTitle: "Mama y Jimin" }, // mamaJimin.png
  { id: 2, url: BTS_IMAGES[5], rotation: "-4deg", sectionTitle: "Mama y Suga" }, // mamaSuga.png
  { id: 3, url: BTS_IMAGES[2], rotation: "6deg", sectionTitle: "Mama y Jin" }, // mamaJin.png
  {
    id: 4,
    url: BTS_IMAGES[0],
    rotation: "-2deg",
    sectionTitle: "Mama y J-Hope",
  }, // mamaJHope.png
  { id: 5, url: BTS_IMAGES[4], rotation: "7deg", sectionTitle: "Mama y RM" }, // mamaRM.png
  { id: 6, url: BTS_IMAGES[6], rotation: "-5deg", sectionTitle: "Mama y V" }, // mamaV.png
  {
    id: 7,
    url: BTS_IMAGES[3],
    rotation: "1deg",
    sectionTitle: "Mama y Jungkook",
  }, // mamaJungKook.png
  {
    id: 8,
    url: BTS_IMAGES[7],
    rotation: "9deg",
    sectionTitle: "Mama y Wang Yibo",
  }, // mamaWangYibo.png
  {
    id: 9,
    url: BTS_IMAGES[8],
    rotation: "-7deg",
    sectionTitle: "Mama y Xiao Zhan",
  }, // mamaXiaoZhan.png
];

// Mensajes de BTS + The Untamed
const BTS_MESSAGES = [
  {
    member: "RM (Joonie)",
    message:
      "Rosa, tu calma pone orden hasta en los días más caóticos. Gracias por pensar siempre en todos antes que en vos. Hoy respirá hondo, leé un poquito y regalate paz. Borahae.",
    photoUrl: COMMENTS_ICONS[4],
  },
  {
    member: "Jin (Worldwide H.)",
    message:
      "¡Worldwide Mamá! Tu sonrisa salva cualquier día. Promesa: yo llevo los chistes, vos te llevás las carcajadas. Comé rico y disfrutá cada mimo. —Jin",
    photoUrl: COMMENTS_ICONS[2],
  },
  {
    member: "Suga (Agust D)",
    message:
      "Trabajás duro como nadie. Ojalá hoy el plan sea música baja, mate calentito y siesta larga. Te lo ganaste. —Yoongi",
    photoUrl: COMMENTS_ICONS[5],
  },
  {
    member: "J-Hope (Hobi)",
    message:
      "Sos nuestro rayo de sol. Donde estás, hay baile, esperanza y ganas de seguir. Que tu día brille como vos. —Hobi",
    photoUrl: COMMENTS_ICONS[0],
  },
  {
    member: "Jimin (Mochi)",
    message:
      "Tu abrazo es casa y tu voz, descanso. Gracias por hacer todo con tanta dulzura. Que hoy te abracen a vos. —Jimin",
    photoUrl: COMMENTS_ICONS[1],
  },
  {
    member: "V (Tae-Tae)",
    message:
      "Tenés esa elegancia tranquila que vuelve bello lo simple. Ojalá tu día tenga arte, buena luz y momentos únicos. Purple you. —V",
    photoUrl: COMMENTS_ICONS[6],
  },
  {
    member: "Jungkook (Kook-ie)",
    message:
      "Golden Mom: nada te frena. Gracias por enseñarnos a empezar bien, una y mil veces. Hoy corré solo hacia lo que te haga feliz. —JK",
    photoUrl: COMMENTS_ICONS[3],
  },
  {
    member: "Wang Yibo",
    message:
      "Disciplina y corazón: combinación perfecta. Que tu día sea sereno y noble, como una buena melodía de guqin. —Wang Yibo",
    photoUrl: COMMENTS_ICONS[7],
  },
  {
    member: "Xiao Zhan",
    message:
      "Tenés una alegría que levanta a cualquiera. Seguí así, auténtica y luminosa. Hoy tocá sonreír sin culpa. —Xiao Zhan",
    photoUrl: COMMENTS_ICONS[8],
  },
];

// === COMPONENTES REUTILIZABLES ===
// Polaroid
const PolaroidCard = ({ photo, sectionTitle }) => (
  <div
    className={`group relative bg-white p-2 shadow-xl cursor-pointer flex flex-col items-center justify-center w-[170px] sm:w-[160px] md:w-[190px] transition-transform duration-300 ease-in-out hover:shadow-2xl hover:rotate-0 hover:scale-[1.05] active:scale-[1.05] rounded-md`}
    style={{ transform: `rotate(${photo.rotation})`, aspectRatio: "1 / 1.2" }}
  >
    <div className="w-full flex-grow p-1 overflow-hidden rounded">
      <img
        src={photo.url}
        alt={`Foto ${sectionTitle} ${photo.id} de Rosa Ávila`}
        className="w-full h-full object-cover rounded will-change-transform transition-transform duration-300 ease-out group-hover:scale-[1.10] group-active:scale-[1.10]"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "https://placehold.co/300x400/ccc/fff?text=Error+Foto";
        }}
      />
    </div>
    <div className="w-full text-center py-2 text-sm text-violet-600 font-bold tracking-wider whitespace-normal font-display">
      {sectionTitle}
    </div>
  </div>
);

// Player
const MusicPlayer = ({ tracks }) => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(() => {
    const idx = tracks.findIndex(
      (t) => (t.title || "").toLowerCase() === "christmas tree"
    );
    return idx >= 0 ? idx : 0;
  });
  const [isPlaying, setIsPlaying] = useState(false);
  const [showList, setShowList] = useState(false);
  const audioRef = useRef(null);

  const currentTrack = tracks[currentTrackIndex];

  useEffect(() => {
    if (!audioRef.current || !currentTrack?.file) return;
    try {
      const abs = new URL(currentTrack.file, window.location.href).href;
      if (audioRef.current.src !== abs) {
        audioRef.current.src = currentTrack.file;
        audioRef.current.load();
      }
      if (isPlaying) {
        audioRef.current
          .play()
          .catch((e) => console.log("Playback blocked:", e));
      } else {
        audioRef.current.pause();
      }
    } catch (e) {
      console.error(e);
    }
  }, [currentTrackIndex, isPlaying, currentTrack]);

  const togglePlayPause = () => {
    if (audioRef.current) setIsPlaying((p) => !p);
  };
  const playNext = () => {
    setCurrentTrackIndex((i) => (i + 1) % tracks.length);
    if (!isPlaying) setIsPlaying(true);
  };
  const playPrevious = () => {
    setCurrentTrackIndex((i) => (i - 1 + tracks.length) % tracks.length);
    if (!isPlaying) setIsPlaying(true);
  };

  return (
    <div
      className="max-w-xl mx-auto mb-16 p-6 bg-gradient-to-r from-violet-400 to-purple-400 rounded-3xl shadow-2xl border border-violet-200 text-white animate-fadeIn"
      style={{ animationDelay: "1.2s" }}
    >
      <button
        onClick={() => setShowList((v) => !v)}
        aria-expanded={showList}
        className="w-full text-xl font-bold text-center mb-2 flex items-center justify-center gap-2 select-none hover:opacity-95 py-3"
      >
        <Volume2 className="w-5 h-5" />
        Playlist Especial ARMY
        {showList ? (
          <ChevronUp className="w-5 h-5" />
        ) : (
          <ChevronDown className="w-5 h-5" />
        )}
      </button>
      <p className="text-xs sm:text-sm text-violet-100/90 text-center -mt-1 mb-3">
        Tocá el título para ver la lista y elegir canciones.
      </p>
      {showList && (
        <div className="mb-4 max-h-56 overflow-y-auto rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm shadow-inner divide-y divide-white/10 pretty-scroll animate-dropdown">
          {tracks.map((t, i) => (
            <button
              key={i}
              onClick={() => {
                setCurrentTrackIndex(i);
                setIsPlaying(true);
                setShowList(false);
              }}
              className={`w-full text-left px-4 py-3 flex items-center justify-between transition ${
                i === currentTrackIndex
                  ? "bg-white/20 font-semibold ring-1 ring-violet-200/40"
                  : "hover:bg-white/10"
              }`}
            >
              {/* Mobile: only title, smaller text */}
              <span className="truncate pr-2 text-sm sm:text-lg md:text-xl">
                {t.title}
                <span className="hidden sm:inline opacity-80"> · {t.performer}</span>
              </span>
              <span className="hidden sm:flex items-center gap-2 text-xs opacity-90">
                {i === currentTrackIndex ? <Music className="w-4 h-4" /> : null}
                {t.album}
              </span>
            </button>
          ))}
        </div>
      )}

      <audio
        ref={audioRef}
        preload="metadata"
        playsInline
        onEnded={playNext}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        key={currentTrackIndex}
      />

      <div className="text-center mb-6 bg-white/10 p-4 rounded-xl shadow-inner">
        <p className="font-extrabold text-2xl sm:text-3xl truncate">
          {currentTrack.title}
        </p>
        <p className="text-sm italic mt-1">
          {currentTrack.performer} | {currentTrack.album}
        </p>
      </div>

      <div className="flex justify-center space-x-6 mt-4">
        <button
          onClick={playPrevious}
          className="p-3 bg-white/20 rounded-full hover:bg-white/30 transition-transform transform hover:scale-110 active:scale-110 shadow-lg"
          aria-label="Canción Anterior"
        >
          <SkipBack className="w-6 h-6" />
        </button>
        <button
          onClick={togglePlayPause}
          className="p-4 bg-yellow-400 rounded-full text-violet-700 hover:bg-yellow-500 transition-transform transform hover:scale-110 active:scale-110 shadow-xl ring-4 ring-violet-200"
          aria-label={isPlaying ? "Pausar" : "Reproducir"}
        >
          {isPlaying ? (
            <Pause className="w-8 h-8 ml-1" />
          ) : (
            <Play className="w-8 h-8 ml-1" />
          )}
        </button>
        <button
          onClick={playNext}
          className="p-3 bg-white/20 rounded-full hover:bg-white/30 transition-transform transform hover:scale-110 active:scale-110 shadow-lg"
          aria-label="Siguiente Canción"
        >
          <SkipForward className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

// Texto de Emiliano
const EMILIANO_LETTER_TEXT = `
Hola ma

Se que ultimamente estoy a mil con la facultad, entre la pagina, la carpeta, parciales y trabajos practicos, me colgue de mas y no te digo nunca las cosas importantes

Queria pedirte perdon por las peleas, discusiones, y las veces que te contesto mal, la verdad, a veces si me sacas de quicio, pero se que soy yo el que esta mal la gran mayoria de veces

Se que bancas muchas cosas mias, se que te preocupas por mi y por eso te siento "molesta" pero esa molestia no es molestia, es interes y preocupacion por mi, y quiero que sepas que admiro tu fuerza, paciencia y el amor inmenso que nos das. Sos mi pilar, ahora y siempre

No hay persona en el mundo que me aguante y me quiera tanto como vos, Gracias por ser la mejor mamá que podria haber perdido, la ARMY mas incondicional y mi mejor amiga

Tu hijo, que te quiere muchisimo
Emiliano.`;

// Carta
const LetterCard = ({ text }) => (
  <div
    className="relative mb-16 max-w-xl w-full mx-auto p-2 sm:p-8 bg-pastel-paper-yellow rounded-xl shadow-2xl border-4 border-old-paper-border transform rotate-[-1deg] transition-all duration-500 ease-in-out hover:scale-[1.015] hover:shadow-[0_12px_30px_rgba(205,170,135,0.14)] active:scale-[1.02] animate-fadeIn"
    style={{ animationDelay: "1.6s", maxWidth: "98vw" }}
  >
    <pre className="text-gray-800 whitespace-pre-wrap p-1 sm:p-2">
      <span className="font-handwritten text-base sm:text-2xl md:text-[28px] leading-relaxed sm:leading-[2.2]">
        {text.trim().split(/(ARMY)/g).map((part, idx) =>
          part === "ARMY" ? (
            <span key={idx} className="font-display text-violet-600 font-extrabold tracking-wide">ARMY</span>
          ) : (
            part
          )
        )}
      </span>
    </pre>
  </div>
);

// Carrusel de Mascotas
const PetCarousel = ({ images }) => {
  const [index, setIndex] = useState(0);
  const isAuto = true;
  const timerRef = useRef(null);

  useEffect(() => {
    if (!isAuto) return;
    timerRef.current = setTimeout(
      () => setIndex((i) => (i + 1) % images.length),
      5000
    );
    return () => clearTimeout(timerRef.current);
  }, [index, isAuto, images.length]);

  const go = (dir) =>
    setIndex((i) => (i + dir + images.length) % images.length);

  return (
    <div className="relative max-w-5xl mx-auto">
      <div className="rounded-3xl bg-white/60 backdrop-blur-md border border-violet-200 shadow-[0_20px_60px_rgba(139,92,246,0.18)] p-2 sm:p-4 overflow-hidden">
        <div className="relative group rounded-2xl overflow-hidden">
          <img
            src={images[index]}
            alt={`Mascota ${index + 1}`}
            className="w-full h-auto object-cover rounded-2xl transition-transform duration-500 will-change-transform group-hover:scale-[1.03]"
            style={{ aspectRatio: "4/3" }}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src =
                "https://placehold.co/800x600/ccc/fff?text=Error+Foto";
            }}
          />
          {/* Gradient violeta más fuerte en mobile */}
          <div
            className="pointer-events-none absolute inset-0 rounded-2xl"
            style={{
              background:
                "linear-gradient(180deg, rgba(139,92,246,0.45) 0%, rgba(139,92,246,0.32) 60%, rgba(255,255,255,0.22) 100%)",
            }}
          />
          {/* Botones solo en desktop */}
          <button
            onClick={() => go(-1)}
            className="hidden sm:grid absolute left-3 top-1/2 -translate-y-1/2 place-items-center w-12 h-12 rounded-full bg-white/70 backdrop-blur ring-1 ring-violet-200 shadow-md hover:shadow-lg hover:bg-white transition"
            aria-label="Foto anterior"
          >
            <ChevronLeft className="w-6 h-6 text-violet-500" />
          </button>
          <button
            onClick={() => go(1)}
            className="hidden sm:grid absolute right-3 top-1/2 -translate-y-1/2 place-items-center w-12 h-12 rounded-full bg-white/70 backdrop-blur ring-1 ring-violet-200 shadow-md hover:shadow-lg hover:bg-white transition"
            aria-label="Siguiente foto"
          >
            <ChevronRight className="w-6 h-6 text-violet-500" />
          </button>

          <div className="absolute inset-x-0 bottom-0 h-1 bg-violet-200/40">
            <div
              key={index}
              className="h-full bg-gradient-to-r from-violet-400 via-purple-400 to-indigo-400 animate-progress"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const App = () => {
  return (
    <div className="min-h-screen rose-wallpaper bg-violet-50 p-4 sm:p-8 font-['Montserrat',sans-serif] text-gray-800">
      <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Parisienne&display=swap');
          @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@700;800&display=swap');

          .font-handwritten { font-family: 'Parisienne', cursive; color:#1a1a1a; text-shadow: .5px .5px 0 rgba(0,0,0,.05); letter-spacing:.15px; line-height:2.0; font-size:1.75rem; }

          .bg-pastel-paper-yellow { position:relative; background: linear-gradient(180deg,#FFF9F4 0%, #F6EDE6 100%);} 
          .border-old-paper-border { border-color:#E9DDD0; }
          .bg-pastel-paper-yellow::before { content:''; position:absolute; inset:-2px; background: radial-gradient(1200px 300px at 50% -100px, rgba(205,170,135,.09), transparent 60%), repeating-linear-gradient(135deg, rgba(0,0,0,.03) 0 2px, transparent 2px 6px), repeating-linear-gradient(45deg, rgba(0,0,0,.03) 0 2px, transparent 2px 6px); border-radius:14px; opacity:.42; z-index:-1; }
          .bg-pastel-paper-yellow::after { content:''; position:absolute; inset:0; pointer-events:none; -webkit-mask-image: radial-gradient(18px 14px at left 20px top 16px, transparent 40%, black 42%), radial-gradient(14px 12px at left 28px top 80px, transparent 40%, black 42%), radial-gradient(16px 12px at right 26px top 40px, transparent 40%, black 42%), radial-gradient(14px 12px at right 30px top 110px, transparent 40%, black 42%), radial-gradient(16px 12px at left 24px bottom 60px, transparent 40%, black 42%), radial-gradient(14px 12px at right 30px bottom 40px, transparent 40%, black 42%); mask-image: radial-gradient(18px 14px at left 20px top 16px, transparent 40%, black 42%), radial-gradient(14px 12px at left 28px top 80px, transparent 40%, black 42%), radial-gradient(16px 12px at right 26px top 40px, transparent 40%, black 42%), radial-gradient(14px 12px at right 30px top 110px, transparent 40%, black 42%), radial-gradient(16px 12px at left 24px bottom 60px, transparent 40%, black 42%), radial-gradient(14px 12px at right 30px bottom 40px, transparent 40%, black 42%); background: linear-gradient(180deg, rgba(0,0,0,.045), rgba(0,0,0,0) 40%); border-radius:14px; opacity:.45; }

          .rose-wallpaper { background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'><g fill='none' stroke='%23a78bfa' stroke-width='1.6' opacity='0.22'><path d='M80 50c22 0 34 16 34 30s-12 30-34 30-34-16-34-30 12-30 34-30z'/><path d='M80 60c16 0 25 11 25 20s-9 20-25 20-25-11-25-20 9-20 25-20z'/><path d='M80 70c9 0 15 6 15 10s-6 10-15 10-15-6-15-10 6-10 15-10z'/><path d='M80 110c0 0-11-6-18-14M80 110c 0 0 11-6 18-14'/></g><circle cx='24' cy='24' r='10' fill='%23ddd6fe' opacity='0.10'/><circle cx='136' cy='136' r='8' fill='%23ddd6fe' opacity='0.10'/></svg>"); background-size:220px 220px; background-repeat:repeat; }

          @keyframes fadeIn { from { opacity:0; transform: translateY(20px);} to { opacity:1; transform: translateY(0);} } 
          .animate-fadeIn { animation: fadeIn .8s cubic-bezier(.25,.46,.45,.94) forwards; opacity: 0; }

          @keyframes progress { from { width:0%; } to { width:100%; } } 
          .animate-progress { animation: progress 5s linear forwards; }

          @keyframes dropdown { from { opacity:0; transform: translateY(-6px) scale(.98);} to { opacity:1; transform: translateY(0) scale(1);} } 
          .animate-dropdown { animation: dropdown .28s ease-out both; }
          .pretty-scroll { scrollbar-width: thin; scrollbar-color: rgba(196,181,253,.55) transparent; }
          .pretty-scroll::-webkit-scrollbar { width:10px; }
          .pretty-scroll::-webkit-scrollbar-track { background: transparent; }
          .pretty-scroll::-webkit-scrollbar-thumb { background: linear-gradient(180deg, rgba(196,181,253,.7), rgba(167,139,250,.7)); border-radius:9999px; border:2px solid rgba(255,255,255,.35); }
          .pretty-scroll:hover::-webkit-scrollbar-thumb { background: linear-gradient(180deg, rgba(196,181,253,.9), rgba(167,139,250,.9)); }

          .font-display { font-family: 'Fraunces', serif; }
          .pretty-title { font-family: 'Fraunces', serif; text-align:center; font-weight:800; letter-spacing:.3px; line-height:1.2; font-size: clamp(2rem, 2.3vw + 1rem, 2.75rem); color: transparent; background-image: linear-gradient(90deg,#c4b5fd,#a78bfa,#ddd6fe); -webkit-background-clip: text; background-clip: text; filter: drop-shadow(0 1px 0 rgba(255,255,255,.6)); position: relative; text-wrap: balance; }
          .pretty-title::after { content:""; display:block; height:4px; width:120px; margin:10px auto 0; border-radius:9999px; background: linear-gradient(90deg, rgba(240,171,252,.55), rgba(167,139,250,.55)); animation: title-underline .8s ease-out both; transform-origin:center; }
          @keyframes title-underline { from { transform: scaleX(.2); opacity:.5; } to { transform: scaleX(1); opacity:1; } }
          .hero-title { font-size: clamp(2rem, 5.2vw + 0.5rem, 3.5rem); }
        `}</style>

      {/* Título y Mensaje de Amor */}
      <header
        className="text-center mb-12 py-10 sm:py-12 bg-violet-100/60 rounded-xl shadow-lg animate-fadeIn"
        style={{ animationDelay: "0.2s" }}
      >
        <div className="flex justify-center items-center mb-4">
          <Heart className="w-8 h-8 text-violet-500 mr-3 animate-pulse" />
          <h1 className="pretty-title font-extrabold">
            ¡Feliz Día de la Madre para vos, Mamá!
          </h1>
          <Heart className="w-8 h-8 text-violet-500 ml-3 animate-pulse" />
        </div>
        <p className="text-base sm:text-xl mt-4 max-w-3xl mx-auto italic px-4 text-violet-800">
          Sos el corazon de la casa, la que sostiene todo aca, gracias por tu
          amor enorme, por bancarnos siempre a mi, a la abu y a todos, por esa
          energia y coraje que le pones a todo y se contagia, hoy es tu dia asi
          que come rico, reite mucho, dejate mimar y prometo no pelearte. Te
          queremos mucho
        </p>
      </header>

      {/* Player de Música BTS */}
      <section
        className="animate-fadeIn mb-10"
        style={{ animationDelay: "0.9s" }}
      >
        <h2 className="pretty-title block mt-0 mb-8 md:mb-12">
          Tu música para hoy
        </h2>
        <MusicPlayer tracks={MUSIC_TRACKS} />
      </section>

      {/* Carta de Emiliano */}
      <section
        className="animate-fadeIn mb-4"
        style={{ animationDelay: "1.4s" }}
      >
        <h2 className="pretty-title block mt-0 mb-8 md:mb-12">
          Una carta de tu hijo
        </h2>
      </section>
      <LetterCard text={EMILIANO_LETTER_TEXT} />

      {/* Sección 1: Carrusel de Mascotas */}
      <section
        className="mb-16 animate-fadeIn"
        style={{ animationDelay: "2s" }}
      >
        <h2 className="pretty-title block mt-0 mb-8 md:mb-12">
          <span className="inline-flex items-center gap-2">
            <PawPrint className="w-7 h-7" /> Los molestos de la casa
          </span>
        </h2>
        <PetCarousel images={MASCOTAS_IMAGES} />
      </section>

      {/* Sección 2: Fotos Juntos */}
      <section
        className="mb-16 animate-fadeIn"
        style={{ animationDelay: "2.4s" }}
      >
        <h2 className="pretty-title block mt-0 mb-8 md:mb-12">
          <span className="inline-flex items-center gap-2">
            <Heart className="w-7 h-7" /> Fotos Juntos (aunque no me dejó sacar
            muchas)
          </span>
        </h2>
        <div className="flex flex-wrap justify-center gap-6 sm:gap-8 p-4 sm:p-8 bg-violet-100/50 rounded-xl shadow-inner">
          {FOTOS_JUNTOS_IMAGES.map((photo, index) => (
            <div
              key={photo.id}
              className={`w-1/2 sm:w-1/4 max-w-[220px] ${
                index >= 4 ? "mx-2" : ""
              } flex justify-center`}
            >
              <PolaroidCard photo={photo} sectionTitle="Mami y yo" />
            </div>
          ))}
        </div>
      </section>

      {/* Sección 3: Momentos con gente que te quiere mucho */}
      <section
        className="mb-16 animate-fadeIn"
        style={{ animationDelay: "2.8s" }}
      >
        <h2 className="pretty-title block mt-0 mb-8 md:mb-12">
          <span className="inline-flex items-center gap-2">
            <Smile className="w-7 h-7" /> Momentos con gente que te quiere mucho
          </span>
        </h2>
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 p-4 sm:p-8 bg-violet-100/50 rounded-xl shadow-inner">
          {FRIEND_PHOTOS.map((photo, index) => (
            <PolaroidCard
              key={photo.id}
              photo={photo}
              sectionTitle={FRIEND_WORDS[index] || ""}
            />
          ))}
        </div>
      </section>

      {/* Sección 4: Fans número 1 */}
      <section
        className="mb-16 animate-fadeIn"
        style={{ animationDelay: "3.2s" }}
      >
        <h2 className="pretty-title block mt-0 mb-8 md:mb-12">
          <span className="inline-flex items-center gap-2">
            <Heart className="w-7 h-7" /> Tus fans número 1
          </span>
        </h2>
        <div className="flex flex-col items-center gap-6 sm:gap-8 p-4 sm:p-8 bg-violet-100/50 rounded-xl shadow-inner">
          <div className="flex justify-center flex-wrap gap-4 sm:gap-6">
            {FAN_PHOTOS_POLAROID.slice(0, 4).map((photo) => (
              <PolaroidCard
                key={photo.id}
                photo={photo}
                sectionTitle={photo.sectionTitle}
              />
            ))}
          </div>
          <div className="flex justify-center flex-wrap gap-4 sm:gap-6">
            {FAN_PHOTOS_POLAROID.slice(4, 7).map((photo) => (
              <PolaroidCard
                key={photo.id}
                photo={photo}
                sectionTitle={photo.sectionTitle}
              />
            ))}
          </div>
          <div className="flex justify-center flex-wrap gap-4 sm:gap-6">
            {FAN_PHOTOS_POLAROID.slice(7, 9).map((photo) => (
              <PolaroidCard
                key={photo.id}
                photo={photo}
                sectionTitle={photo.sectionTitle}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Sección 5: Mensajes VIP */}
      <section
        className="pb-16 animate-fadeIn"
        style={{ animationDelay: "3.6s" }}
      >
        <h2 className="pretty-title block mt-0 mb-8 md:mb-12">
          <span className="inline-flex items-center gap-2">
            <Star className="w-7 h-7" /> Mensajes de Tus Fans VIP
          </span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 justify-center px-2">
          {BTS_MESSAGES.map((msg, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-lg border-2 border-violet-300 hover:shadow-2xl hover:border-violet-400 transition-all duration-300 transform hover:scale-[1.05] active:scale-[1.05] flex flex-col items-center text-center"
            >
              <img
                src={msg.photoUrl}
                alt={`Foto de ${msg.member}`}
                className="w-24 h-24 object-cover rounded-full mb-4 ring-4 ring-violet-300/80 will-change-transform transition-transform hover:scale-105 active:scale-105"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src =
                    "https://placehold.co/96x96/f9a8d4/831843?text=FAN";
                }}
              />
              <Star className="w-5 h-5 mb-2" />
              <p className="italic text-gray-700 mb-4 font-medium text-[15px] sm:text-base leading-relaxed">
                {msg.message}
              </p>
              <p className="font-bold text-violet-500 text-lg sm:text-xl flex items-center font-display">
                <Send className="w-4 h-4 mr-2" />
                {msg.member}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center mt-12 pt-6 border-t border-violet-300/50 text-violet-700 text-sm">
        <p>
          Hecho con todo el amor y el sueño del mundo por tu hijo que te quiere
          mucho
        </p>
        <p className="mt-1">
          Feliz día, mamá! No tengo para el desayuno pero bueno, hice esto jaja.
        </p>
      </footer>
    </div>
  );
};

export default App;

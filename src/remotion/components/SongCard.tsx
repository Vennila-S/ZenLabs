import { Img, staticFile } from "remotion";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

const { fontFamily: inter } = loadInter("normal", {
  weights: ["400", "500", "600"],
  subsets: ["latin"],
});

export type Song = {
  title: string;
  artist: string;
  avatar: string; // filename in public/images/
  label: string; // e.g. "Avatar.1"
};

export const SongCard: React.FC<{ song: Song; width?: number }> = ({
  song,
  width = 360,
}) => {
  return (
    <div
      style={{
        width,
        padding: 14,
        display: "flex",
        alignItems: "center",
        gap: 14,
        background: "rgba(10, 25, 15, 0.75)",
        border: "1px solid rgba(180, 220, 190, 0.25)",
        borderRadius: 18,
        boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
        fontFamily: inter,
        color: "#f2f7f3",
      }}
    >
      <div
        style={{
          position: "relative",
          width: 64,
          height: 64,
          borderRadius: 10,
          overflow: "hidden",
          flexShrink: 0,
        }}
      >
        <Img
          src={staticFile(`images/${song.avatar}`)}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontFamily: inter,
            fontWeight: 700,
            fontSize: 14,
            textShadow: "0 1px 3px rgba(0,0,0,0.6)",
            letterSpacing: 0.3,
          }}
        >
          {song.label}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6, minWidth: 0 }}>
        <div
          style={{
            fontSize: 18,
            fontWeight: 600,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {song.title}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: 9,
              background: "#22c55e",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#04140a",
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            ↓
          </div>
          <div
            style={{
              background: "rgba(220,230,225,0.18)",
              color: "#e6ede8",
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: 0.8,
              padding: "2px 8px",
              borderRadius: 4,
            }}
          >
            LYRICS
          </div>
          <div style={{ fontSize: 13, color: "#c9d4cc" }}>{song.artist}</div>
        </div>
      </div>
    </div>
  );
};

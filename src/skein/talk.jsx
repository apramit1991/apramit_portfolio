import { useState } from "react";

import { Icon } from "./pieces";

// Apramit answering "Why hire me?" himself, once, where the orb rests.
// The picture is AI-generated and the voice is his own, so the label must stay.
export const FILM = "/assets/why-hire/apramit.mp4";

const LINES = [
  [0.4, "Hi, I’m Apramit."],
  [2, "I spent years building software before I started designing it,"],
  [5.2, "so my designs actually ship."],
  [7.5, "I take messy, complex work and make it simple."],
  [10.8, "One gym platform I designed won four paying customers."],
  [14.7, "Now I design AI agents people can trust."],
  [17.75, "If that’s what you need, let’s talk."],
];
export const lineAt = (t) => LINES.findLast(([from]) => t >= from)?.[1] || "";

// `talk`: null, "on", or "quiet" when the browser refused to start with sound.
export function Talk({ talk, filmRef, onPlaying, onDone, onSound }) {
  const [line, setLine] = useState("");
  const [muted, setMuted] = useState(false);
  return (
    <div className={`sk-talk ${talk ? "is-on" : ""}`} inert={talk ? undefined : ""}>
      <video
        ref={filmRef}
        src={FILM}
        preload="none"
        playsInline
        disablePictureInPicture
        aria-label="Apramit on why you should hire him"
        onPlaying={onPlaying}
        onEnded={onDone}
        onError={onDone}
        onTimeUpdate={(e) => setLine(lineAt(e.currentTarget.currentTime))}
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
      />
      <div className="sk-talk-controls">
        <button type="button" onClick={onSound} aria-label={muted ? "Turn sound on" : "Mute"}>
          <Icon name={muted ? "muted" : "sound"} size={20} />
        </button>
        <button type="button" onClick={onDone} aria-label="Skip the video">
          <Icon name="close" size={20} />
        </button>
      </div>
      {talk === "quiet" && muted && (
        <button type="button" className="sk-talk-unmute" onClick={onSound}>
          Tap for sound
        </button>
      )}
      <p className="sk-talk-line">{line}</p>
      <p className="sk-talk-note">AI-generated video, my real voice</p>
    </div>
  );
}

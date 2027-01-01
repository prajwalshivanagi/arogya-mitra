import Icon from "./icons";

type RobotProps = {
  /** True while the feature cards are shown (hover, tap or focus). */
  active: boolean;
  label: string;
  onEnter: () => void;
  onLeave: () => void;
  onActivate: () => void;
};

// Mitra robot. Drawn with CSS only (see index.css), so it needs no image files.
// The face always stays a face (brows, eyes, cheeks, smile). No symbols or
// icons are shown on the screen.
export default function Robot({ active, label, onEnter, onLeave, onActivate }: RobotProps) {
  return (
    <button
      type="button"
      className="robot-btn"
      aria-label={label}
      onMouseEnter={onEnter}
      onFocus={onEnter}
      onBlur={onLeave}
      onClick={onActivate}
    >
      <span className="robot-scale" aria-hidden="true">
        <span className="robot-ring" />
        <span className={`robot ${active ? "is-active" : ""}`}>
          <span className="robot-antenna" />

          <span className="robot-head">
            <span className="robot-ear robot-ear-l" />
            <span className="robot-ear robot-ear-r" />
            <span className="robot-face">
              <span className="robot-brows">
                <span />
                <span />
              </span>
              <span className="robot-eyes">
                <span className="robot-eye" />
                <span className="robot-eye" />
              </span>
              <span className="robot-cheeks">
                <span />
                <span />
              </span>
              <span className="robot-smile" />
            </span>
            <span className="robot-gloss" />
          </span>

          <span className="robot-neck" />

          <span className="robot-body">
            <span className="robot-plus">
              <Icon name="plus" strokeWidth={3.6} />
            </span>
          </span>

          <span className="robot-arm robot-arm-l">
            <span className="robot-hand" />
          </span>
          <span className="robot-arm robot-arm-r">
            <span className="robot-hand" />
          </span>
        </span>
      </span>
    </button>
  );
}

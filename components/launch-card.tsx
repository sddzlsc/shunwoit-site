const log = [
  ["WK 1", "One journey. Account path checked."],
  ["WK 2", "Prototype in native WeChat patterns."],
  ["WK 3–4", "Build, login, WeChat Pay and backend."],
  ["WK 5", "Review, launch, training and handover."],
];

export function LaunchCard() {
  return (
    <div className="field-wrap" aria-label="Illustrative WeChat launch plan">
      <div className="field-card">
        <div className="field-card-top">
          <span>China launch log</span>
          <span>WECHAT · MINI PROGRAM</span>
        </div>
        <div className="field-status">
          <span className="pulse" aria-hidden="true" />
          <span>Scope ready</span>
        </div>
        <div className="field-log">
          {log.map(([time, text], index) => (
            <div className="field-line" key={time}>
              <span className="field-day">{time}</span>
              <span className="field-text">{text}</span>
              <span className="field-mark" aria-hidden="true">
                {index === 3 ? "●" : "✓"}
              </span>
            </div>
          ))}
        </div>
        <div className="field-card-bottom">
          <div>
            <strong>1</strong>
            <span>market</span>
          </div>
          <div>
            <strong>1</strong>
            <span>team</span>
          </div>
          <div>
            <strong>100%</strong>
            <span>yours</span>
          </div>
        </div>
      </div>
      <div className="field-sticker">
        <span className="field-sticker-small">WeChat build</span>
        <span className="field-sticker-big">from $3.9k</span>
        <span className="field-sticker-small">WeChat · Pay · Filing</span>
      </div>
      <div className="field-note">An illustrative launch rhythm. Real projects vary.</div>
    </div>
  );
}

import { useRef, useState } from 'react';

function display(value, suffix = '') {
  return value === null || value === undefined || value === '' ? '—' : `${value}${suffix}`;
}

/**
 * Lightweight CSS 3D wearable visual. Drag the stage to rotate the watch.
 * The browser-generated buzzer is a presentation sound, not a physical alarm.
 */
export default function Wearable3D({
  worker,
  distressed = false,
  incident,
  buzzerStatus = 'READY',
  buzzerLocked = false,
  onTestBuzzer,
}) {
  const [rotation, setRotation] = useState({ x: -13, y: -23 });
  const dragRef = useRef(null);
  const heartRate = worker?.vitals?.heart_rate_bpm;
  const temperature = worker?.sensors?.temperature_c;
  const airText = worker?.airResponse === 'ELEVATED'
    ? 'ELEVATED RESPONSE'
    : worker?.sensors?.mq2_adc_raw !== null && worker?.sensors?.mq2_adc_raw !== undefined
      ? 'SENSOR ACTIVE'
      : 'NOT AVAILABLE';

  const onPointerDown = (event) => {
    if (event.target.closest('button')) return;
    dragRef.current = { x: event.clientX, y: event.clientY, rotation };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const onPointerMove = (event) => {
    if (!dragRef.current) return;
    const dx = event.clientX - dragRef.current.x;
    const dy = event.clientY - dragRef.current.y;
    setRotation({
      x: Math.max(-42, Math.min(42, dragRef.current.rotation.x - dy * 0.45)),
      y: Math.max(-48, Math.min(48, dragRef.current.rotation.y + dx * 0.55)),
    });
  };

  const onPointerUp = () => { dragRef.current = null; };
  const buzzerActive = buzzerStatus === 'ACTIVE';
  const buzzerUnavailable = buzzerStatus === 'UNAVAILABLE';

  return (
    <section className={`sd-panel sd-wearable-panel ${distressed ? 'is-distressed' : ''}`}>
      <div className="sd-panel-head">
        <div>
          <p className="sd-eyebrow">CONNECTED WEARABLE</p>
          <h2>Worker safety device</h2>
        </div>
        <span className={`sd-watch-state ${distressed ? 'alert' : ''}`}>
          {distressed ? 'DISTRESS' : 'MONITORING'}
        </span>
      </div>

      <div
        className={`sd-watch-stage ${distressed ? 'distress-stage' : ''}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        role="img"
        aria-label={`Interactive 3D wearable for ${worker?.worker_id || 'unassigned worker'}. Drag to rotate.`}
      >
        <div
          className={`sd-watch-model ${distressed ? 'watch-distressed' : ''}`}
          style={{ transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)` }}
        >
          <div className="sd-watch-strap sd-watch-strap-top"><span /><span /><span /><span /></div>
          <div className="sd-watch-strap sd-watch-strap-bottom"><span /><span /><span /><span /></div>
          <div className="sd-watch-case">
            <div className="sd-watch-side-button" />
            <div className="sd-watch-bezel">
              <div className="sd-watch-glass">
                <div className="sd-watch-screen-top">
                  <span>SAFEDESCENT</span>
                  <i className={distressed ? 'blink' : ''} />
                </div>
                <div className="sd-watch-worker">{worker?.worker_id || 'SD-WORKER'}</div>
                <div className="sd-watch-bpm-label">HEART RATE · {worker?.vitals?.source === 'SIMULATED' ? 'SIMULATED' : 'DEVICE'}</div>
                <div className="sd-watch-bpm">{display(heartRate)}<small>BPM</small></div>
                <div className={`sd-watch-status ${distressed ? 'danger' : ''}`}>
                  {distressed ? 'SOS · ALERT ACTIVE' : '● MONITORING'}
                </div>
                <div className="sd-watch-divider" />
                <div className="sd-watch-readings">
                  <span><small>ZONE</small><b>{worker?.zone || '—'}</b></span>
                  <span><small>TEMP.</small><b>{display(temperature, '°C')}</b></span>
                </div>
                <div className="sd-watch-air">AIR SENSOR · {airText}</div>
              </div>
            </div>
          </div>
        </div>
        {distressed && <div className="sd-watch-pulse pulse-one" />}
        {distressed && <div className="sd-watch-pulse pulse-two" />}
      </div>

      <div className="sd-watch-caption">
        <strong>{worker?.worker_id || 'No worker selected'}</strong>
        <span>{worker?.device_id || 'Wearable not assigned'}</span>
      </div>

      {distressed && (
        <div className="sd-watch-distress-banner" role="status">
          <b>⚠ DISTRESS SIGNAL</b>
          <span>{incident?.message || 'Emergency event detected in the demonstration.'}</span>
        </div>
      )}

      <div className="sd-buzzer-controls">
        <div className={`sd-buzzer-status ${buzzerActive ? 'active' : ''} ${buzzerUnavailable ? 'unavailable' : ''}`}>
          <i />
          {buzzerActive ? 'AUDIBLE BUZZER ACTIVE' : buzzerUnavailable ? 'AUDIO UNAVAILABLE' : 'BUZZER READY'}
        </div>
        {buzzerLocked ? (
          <span className="sd-buzzer-locked">
            {buzzerActive ? 'ACKNOWLEDGE TO SILENCE' : 'INCIDENT REQUIRES ACKNOWLEDGEMENT'}
          </span>
        ) : buzzerActive ? (
          <span className="sd-buzzer-locked">TEST TONE PLAYING</span>
        ) : (
          <button className="sd-test-buzzer" onClick={onTestBuzzer} type="button">TEST BUZZER</button>
        )}
      </div>
      <p className="sd-footnote">Drag the device to rotate it. Demo buzzer sound plays through the browser; physical buzzer integration is a separate hardware step.</p>
    </section>
  );
}

import { useEffect, useRef } from 'react';
import { mountUpdatesDiagnosticsPanel } from '@dev-centr/configui-web/dom';
import type { UpdatesDiagnosticsBridge } from '@dev-centr/configui-web';

declare global {
  interface Window {
    appEssentials?: UpdatesDiagnosticsBridge;
  }
}

export function UpdatesDiagnosticsModal({ onClose }: { onClose: () => void }) {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = hostRef.current;
    const bridge = window.appEssentials;
    if (!el || !bridge) return;
    return mountUpdatesDiagnosticsPanel(el, {
      bridge,
      onOpenExternal: (url) => {
        void bridge.openExternal(url);
      },
    });
  }, []);

  return (
    <div className="screen-config-overlay" onClick={onClose}>
      <div
        className="screen-config-panel"
        style={{ width: '680px', maxWidth: '92vw', maxHeight: '85vh', overflowY: 'auto' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h3 className="screen-config-title" style={{ margin: 0 }}>Settings — Updates &amp; Diagnostics</h3>
          <button type="button" className="app-launcher-close" onClick={onClose}>Close</button>
        </div>
        <div ref={hostRef} />
      </div>
    </div>
  );
}

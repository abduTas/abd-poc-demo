"use client";

import { useEffect, useState } from "react";
import { Provider } from "react-redux";
import type { Store } from "@reduxjs/toolkit";
import type { RootState } from "@/types/mfe-store";
import { RemoteShellLoader } from "@/components/mfe/remote-shell-loader";
import { SharedStateDemo } from "@/components/mfe/shared-state-demo";
import { loadViteRemoteExpose } from "@/lib/mfe/vite-remote-loader";
import { MFE_STATE_ENTRY } from "@/lib/mfe/remote-urls";

export function MicroPageClient() {
  const [store, setStore] = useState<Store<RootState> | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const timeoutId = window.setTimeout(() => {
      if (!cancelled) {
        setError(
          `Timed out loading ${MFE_STATE_ENTRY}. Ensure abd-mfe-state is running with npm run dev.`,
        );
      }
    }, 15_000);

    loadViteRemoteExpose<{ getStore: () => Store<RootState> }>(MFE_STATE_ENTRY, "./store")
      .then((module) => {
        if (cancelled) return;
        window.clearTimeout(timeoutId);
        setStore(module.getStore());
      })
      .catch((err: Error) => {
        if (cancelled) return;
        window.clearTimeout(timeoutId);
        setError(err.message);
      });

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, []);

  if (error) {
    return (
      <div className="card border-rose-900/50 bg-rose-950/30 p-4 text-sm text-rose-200">
        <p className="font-semibold">Shared state remote unavailable</p>
        <p className="mt-2">{error}</p>
        <p className="mt-2 text-rose-300/80">
          Run <code className="text-rose-100">npm run dev</code> in abd-mfe-state (port 3002) and
          abd-mfe-shell (port 3001). Vite remotes must use preview mode — plain{" "}
          <code className="text-rose-100">vite</code> dev does not serve remoteEntry.js.
        </p>
      </div>
    );
  }

  if (!store) {
    return (
      <div className="card animate-pulse p-6 text-sm text-slate-400">Loading shared state…</div>
    );
  }

  return (
    <Provider store={store}>
      <div className="space-y-6">
        <SharedStateDemo />
        <RemoteShellLoader />
      </div>
    </Provider>
  );
}

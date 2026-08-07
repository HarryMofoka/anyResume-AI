'use client';

import { createContext, useContext } from 'react';

interface RuntimeConfig {
  authEnabled: boolean;
}

const RuntimeConfigContext = createContext<RuntimeConfig>({ authEnabled: false });

/**
 * RuntimeConfigProvider component/function.
 * Handles core logic or rendering for this module.
 */
export function RuntimeConfigProvider({
  children,
  authEnabled,
}: {
  children: React.ReactNode;
  authEnabled: boolean;
}) {
  return (
    <RuntimeConfigContext.Provider value={{ authEnabled }}>
      {children}
    </RuntimeConfigContext.Provider>
  );
}

/**
 * useRuntimeConfig component/function.
 * Handles core logic or rendering for this module.
 */
export function useRuntimeConfig() {
  return useContext(RuntimeConfigContext);
}

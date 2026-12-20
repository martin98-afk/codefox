import { create } from "zustand";

/**
 * Renderer requests that steer Settings' Model configuration page from the
 * composer's model picker:
 * - `list`: show the provider list (footer "new" button);
 * - `edit`: open one provider's inline editor (provider group edit button).
 * ModelConfigPage consumes each request once and clears it.
 */
export type ModelConfigRequestTarget =
  | { kind: "list" }
  | { kind: "edit"; providerId: string };

export const useModelConfigRequest = create<{
  target: ModelConfigRequestTarget | null;
  request: (target: ModelConfigRequestTarget) => void;
  clear: () => void;
}>((set) => ({
  target: null,
  request: (target) => set({ target }),
  clear: () => set({ target: null }),
}));

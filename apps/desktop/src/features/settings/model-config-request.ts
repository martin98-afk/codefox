import { create } from "zustand";

/**
 * Renderer requests that steer Settings' Model configuration page from the
 * composer's model picker:
 * - `add`: open the Add Service flow (footer "new" button);
 * - `list`: show the provider list (back to the list);
 * - `edit`: open one provider's inline editor (provider group edit button).
 * ModelConfigPage consumes each request once and clears it.
 */
export type ModelConfigRequestTarget =
  | { kind: "add" }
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

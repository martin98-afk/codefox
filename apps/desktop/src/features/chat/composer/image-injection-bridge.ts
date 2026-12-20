import { useSyncExternalStore } from "react";

/** An annotated PNG handed from an image viewer to the active composer. */
export type ComposerImageFile = {
  name: string;
  mimeType: string;
  data: ArrayBuffer;
};

export type ComposerImageInjectionHandle = {
  /** False while the composer refuses attachments or input. */
  canAttach: boolean;
  /** Append the image as a new attachment; true when the draft took it. */
  attach: (file: ComposerImageFile) => Promise<boolean>;
  /** Replace one existing draft attachment, keeping its inline token. */
  replace: (referenceId: string, file: ComposerImageFile) => Promise<boolean>;
};

/**
 * The mounted composer's attachment door for image viewers. Viewers outside
 * the composer tree (the transcript lightbox) reach the active composer here,
 * the same way the plugin draft bridge lends the composer to plugin actions.
 */
class ComposerImageInjectionBridge {
  private handles: ComposerImageInjectionHandle[] = [];
  private listeners = new Set<() => void>();

  register = (handle: ComposerImageInjectionHandle): (() => void) => {
    this.handles.push(handle);
    this.notify();
    return () => {
      const index = this.handles.indexOf(handle);
      if (index < 0) return;
      this.handles.splice(index, 1);
      this.notify();
    };
  };

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  available = (): boolean => Boolean(this.handles.at(-1)?.canAttach);

  attach = async (file: ComposerImageFile): Promise<boolean> => {
    const handle = this.handles.at(-1);
    return handle?.canAttach ? handle.attach(file) : false;
  };

  replace = async (referenceId: string, file: ComposerImageFile): Promise<boolean> => {
    const handle = this.handles.at(-1);
    return handle?.canAttach ? handle.replace(referenceId, file) : false;
  };

  private notify(): void {
    for (const listener of [...this.listeners]) listener();
  }
}

export const composerImageBridge = new ComposerImageInjectionBridge();

const noServerSnapshot = () => false;

/** Whether a composer that can take an annotated image is mounted now. */
export function useComposerImageInjectionAvailable(): boolean {
  return useSyncExternalStore(
    composerImageBridge.subscribe,
    composerImageBridge.available,
    noServerSnapshot,
  );
}

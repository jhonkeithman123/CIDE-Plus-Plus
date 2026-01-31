import React, { createContext, useContext } from "react";

type EditorContextType = {
  code: string;
  setCode: (code: string) => void;
  onOpen: () => void;
  onSave: () => void;
  onCompile: () => void;
  onRun: () => void;
};

export const EditorContext = createContext<EditorContextType | undefined>(
  undefined,
);

export function useEditor() {
  const ctx = useContext(EditorContext);
  if (!ctx) throw new Error("useEditor must be used within EditorProvider");
  return ctx;
}

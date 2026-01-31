import React, { createContext, useContext, useState, ReactNode } from "react";
import { MessageBoxModal } from "./messageBox";
import type { MessageBox } from "shared-utils";

type MessageBoxContextType = {
  showMessageBox: (box: MessageBox) => void;
};

const MessageBoxContext = createContext<MessageBoxContextType>({
  showMessageBox: () => {},
});

export function useMessageBox() {
  return useContext(MessageBoxContext);
}

export function MessageBoxProvider({ children }: { children: ReactNode }) {
  const [messageBox, setMessageBox] = useState<MessageBox | null>(null);

  const showMessageBox = (box: MessageBox) => setMessageBox(box);

  return (
    <MessageBoxContext.Provider value={{ showMessageBox }}>
      {children}
      <MessageBoxModal
        visible={!!messageBox}
        messageBox={messageBox}
        onClose={() => setMessageBox(null)}
      />
    </MessageBoxContext.Provider>
  );
}

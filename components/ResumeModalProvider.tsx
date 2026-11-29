"use client";

import React, { createContext, useContext, useState } from "react";
import ResumePreviewModal from "@/components/ui/ResumePreviewModal";

interface ResumeModalContextType {
  isResumeOpen: boolean;
  openResumeModal: () => void;
  closeResumeModal: () => void;
}

const ResumeModalContext = createContext<ResumeModalContextType | undefined>(undefined);

export function ResumeModalProvider({ children }: { children: React.ReactNode }) {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const openResumeModal = () => setIsResumeOpen(true);
  const closeResumeModal = () => setIsResumeOpen(false);

  return (
    <ResumeModalContext.Provider
      value={{
        isResumeOpen,
        openResumeModal,
        closeResumeModal,
      }}
    >
      {children}
      <ResumePreviewModal isOpen={isResumeOpen} onClose={closeResumeModal} />
    </ResumeModalContext.Provider>
  );
}

export function useResumeModal() {
  const context = useContext(ResumeModalContext);
  if (!context) {
    throw new Error("useResumeModal must be used within a ResumeModalProvider");
  }
  return context;
}

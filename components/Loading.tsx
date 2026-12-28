"use client";

import SceneBoundary from "@/components/SceneBoundary";
import LoadingCanvas from "./canvas/LoadingCanvas";

const Loading = () => {
  return (
    <div className="flex h-screen w-screen items-center justify-center bg-[#050816]">
      <SceneBoundary
        fallback={
          <p role="status" className="text-white">
            Loading...
          </p>
        }
      >
        <LoadingCanvas />
      </SceneBoundary>
    </div>
  );
};

export default Loading;

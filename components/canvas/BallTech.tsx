import {
  Decal,
  Float,
  Preload,
  View,
  useTexture,
  PresentationControls,
} from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import React, { Suspense, useEffect, useState } from "react";
import CanvasLoader from "./Loader";

const BallTech = (props: any) => {
  // console.log(props);
  const [decal] = useTexture([props.imgUrl]);

  return (
    <Float speed={3} rotationIntensity={1} floatIntensity={2}>
      <ambientLight intensity={1} />
      <directionalLight position={[0, 0, 2]} />
      <hemisphereLight intensity={1} groundColor="white" />
      <mesh castShadow receiveShadow scale={2.5}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#ffffff"
          polygonOffset
          polygonOffsetFactor={-10}
          flatShading
          roughness={0}
        />
        <Decal
          position={[0, 0, 1]}
          rotation={[0, 0, 0]}
          scale={1}
          map={decal}
        />
      </mesh>
    </Float>
  );
};

const BallCanvas = ({ data }: any) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const items = React.useMemo(
    () =>
      data
        .filter((item: any) => item?.icon)
        .map((item: any) => ({
          icon: item.icon,
          track: React.createRef<HTMLDivElement>(),
        })),
    [data],
  ) as { icon: string; track: React.RefObject<HTMLDivElement> }[];
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 768px)");

    setIsMobile(mediaQuery.matches);

    const handleMediaQueryChange = (event: MediaQueryListEvent) => {
      setIsMobile(event.matches);
    };

    mediaQuery.addEventListener("change", handleMediaQueryChange);

    return () => {
      mediaQuery.removeEventListener("change", handleMediaQueryChange);
    };
  }, []);

  return (
    <div ref={ref} className="container">
      {items.map(({ icon, track }) => (
        <div
          key={icon}
          ref={track}
          className={isMobile ? "view-mobile" : "view"}
        />
      ))}
      <Canvas
        eventSource={ref as React.MutableRefObject<HTMLElement>}
        className="canvas"
      >
        {items.map(({ icon, track }) => (
          <Suspense key={icon} fallback={<CanvasLoader />}>
            <View track={track as React.MutableRefObject<HTMLElement>}>
              <PresentationControls>
                <BallTech imgUrl={"/tech/" + icon} />
              </PresentationControls>
            </View>
          </Suspense>
        ))}
        <Preload all />
      </Canvas>
    </div>
  );
};

export default BallCanvas;

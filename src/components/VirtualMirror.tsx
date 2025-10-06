"use client";

import { useEffect, useRef, useState } from "react";
import type { ClothingItem } from "@/types/clothing";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";

type Props = {
  selectedClothing: ClothingItem | null;
};

export function VirtualMirror({ selectedClothing }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer>();
  const [isDragging, setIsDragging] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [overlayPos, setOverlayPos] = useState({ x: 0, y: 0, scale: 1 });

  // Webcam setup
  useEffect(() => {
    if (!videoRef.current) return;
    navigator.mediaDevices
      .getUserMedia({ video: { facingMode: "user" } })
      .then((stream) => {
        videoRef.current!.srcObject = stream;
      });
  }, []);

  // Three.js overlay setup
  useEffect(() => {
    if (!canvasRef.current) return;

    // Clean up previous renderer
    rendererRef.current?.dispose();
    canvasRef.current.innerHTML = "";

    const width = 480;
    const height = 640;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    rendererRef.current = renderer;
    canvasRef.current.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 2;

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 1));

    let model: THREE.Group | null = null;

    // Load clothing model if selected
    if (selectedClothing && selectedClothing.model) {
      const loader = new GLTFLoader();
      loader.load(selectedClothing.model, (gltf) => {
        model = gltf.scene;
        model.position.set(overlayPos.x, overlayPos.y, 0);
        model.scale.set(overlayPos.scale, overlayPos.scale, overlayPos.scale);
        scene.add(model);
      });
    }

    function animate() {
      requestAnimationFrame(animate);
      if (model) {
        model.position.set(overlayPos.x, overlayPos.y, 0);
        model.scale.set(overlayPos.scale, overlayPos.scale, overlayPos.scale);
      }
      renderer.render(scene, camera);
    }
    animate();

    return () => {
      renderer.dispose();
      canvasRef.current && (canvasRef.current.innerHTML = "");
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedClothing, overlayPos]);

  // Drag-and-drop/resize overlay logic
  const onMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setOffset({
      x: e.nativeEvent.offsetX - overlayPos.x * 240 + 240,
      y: e.nativeEvent.offsetY - overlayPos.y * 320 + 320,
    });
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setOverlayPos((prev) => ({
        ...prev,
        x: (e.nativeEvent.offsetX - offset.x) / 240,
        y: (e.nativeEvent.offsetY - offset.y) / 320,
      }));
    }
  };

  const onMouseUp = () => setIsDragging(false);

  // Simple pinch-to-zoom for resizing (desktop: mouse wheel)
  const onWheel = (e: React.WheelEvent) => {
    setOverlayPos((prev) => ({
      ...prev,
      scale: Math.max(0.3, Math.min(2, prev.scale + (e.deltaY < 0 ? 0.03 : -0.03))),
    }));
  };

  return (
    <div className="relative flex flex-col items-center">
      <div className="relative w-[480px] h-[640px] rounded-2xl shadow-xl overflow-hidden border-4 border-gray-800">
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          className="absolute w-full h-full object-cover"
          style={{ zIndex: 1 }}
        />
        <div
          ref={canvasRef}
          className="absolute top-0 left-0 w-full h-full"
          style={{ zIndex: 2, pointerEvents: "auto" }}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onMouseLeave={onMouseUp}
          onWheel={onWheel}
        />
        <div className="absolute bottom-2 left-2 bg-gray-700/70 text-xs rounded px-3 py-1 text-white">
          Virtual Mirror
        </div>
      </div>
      <div className="mt-2 text-gray-400 text-xs">
        {selectedClothing
          ? "Drag or scroll to adjust clothing overlay"
          : "Select an outfit to try on!"}
      </div>
    </div>
  );
}
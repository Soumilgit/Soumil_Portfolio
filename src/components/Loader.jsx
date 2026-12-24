import { Html } from "@react-three/drei";

const CanvasLoader = () => {
  return (
    <Html
      as="div"
      center
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        background: "transparent",
      }}
    >
      <span className="canvas-loader"></span>
      <p
        style={{
          fontSize: 14,
          color: "rgba(241, 241, 241, 0.7)", // Fixes text being fully transparent
          fontWeight: 800,
          marginTop: 40,
        }}
      >
        Loading 3D scene...
      </p>
    </Html>
  );
};

export default CanvasLoader;

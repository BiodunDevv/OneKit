import { AnimatedMeshGradient } from '../../../../registry/native/components/mesh-gradient';
import { BackdropScreen } from './backdrop-screen';

export default function MeshGradientScreen() {
  return (
    <BackdropScreen title="Mesh gradient" about="Colours blend across a moving mesh.">
      <AnimatedMeshGradient
        speed={1}
        contrast={0.5}
        noise={2}
        blur={1.5}
        animated
        colors={[
          { r: 1.0, g: 0.82, b: 0.18 },
          { r: 1.0, g: 0.48, b: 0.12 },
          { r: 0.95, g: 0.25, b: 0.18 },
          { r: 0.35, g: 0.08, b: 0.12 },
        ]}
      />
    </BackdropScreen>
  );
}

import { ReactLenis } from 'lenis/react';
import CustomCursor from './components/CustomCursor';
import Scene from './components/Scene';

function App() {
  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothTouch: true }}>
      <main className="relative min-h-screen bg-black text-white selection:bg-accent selection:text-white">
        <CustomCursor />
        <Scene />
      </main>
    </ReactLenis>
  );
}

export default App;

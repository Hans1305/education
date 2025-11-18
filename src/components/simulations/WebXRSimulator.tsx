/**
 * WebXR-based 3D Simulation Component
 * Fallback for non-VR users, full VR for headset users
 */

'use client';

import { Canvas } from '@react-three/fiber';
import { XR, Controllers, Hands } from '@react-three/xr';
import { useState, Suspense } from 'react';
import { OrbitControls, Environment } from '@react-three/drei';
import { HVACScenario } from './scenarios/HVACScenario';
import { ElectricalWiringScenario } from './scenarios/ElectricalWiringScenario';
import { VRSimulatorUI } from './VRSimulatorUI';
import { api } from '@/lib/api';


interface WebXRSimulatorProps {
  scenarioId: string;
  lessonId: string;
  onComplete: (score: number, sessionData: any) => void;
}

export const WebXRSimulator: React.FC<WebXRSimulatorProps> = ({
  scenarioId,
  lessonId,
  onComplete,
}) => {
  const [isVR, setIsVR] = useState(false);
  const [sessionStartTime] = useState(Date.now());

  const scenarios: Record<string, React.FC<any>> = {
    'hvac-troubleshooting-01': HVACScenario,
    'electrical-wiring-01': ElectricalWiringScenario,
    // ... add more scenarios
  };

  const ScenarioComponent = scenarios[scenarioId];

  if (!ScenarioComponent) {
    return <div>Scenario not found</div>;
  }

  return (
    <div className="w-full h-screen bg-as-charcoal">
      <Canvas
        camera={{ position: [0, 1.6, 3], fov: 50 }}
        style={{ background: 'linear-gradient(to bottom, #2D3436, #636E72)' }}
      >
        <Suspense fallback={null}>
          <XR 
            onSessionStart={() => setIsVR(true)}
            onSessionEnd={() => setIsVR(false)}
          >
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1} />
            
            {/* 3D Scenario */}
            <ScenarioComponent
              lessonId={lessonId}
              onScoringEvent={(event: any) => {
                // Send telemetry to backend
                api.post('/vr-session-events', {
                  lesson_id: lessonId,
                  event_type: event.type,
                  correctness: event.correct,
                  timestamp: Date.now() - sessionStartTime,
                });
              }}
            />

            {/* VR Controllers */}
            {isVR && (
              <>
                <Controllers />
                <Hands />
              </>
            )}

            {/* Non-VR controls */}
            {!isVR && (
              <OrbitControls 
                enablePan={true} 
                enableZoom={true} 
                enableRotate={true}
              />
            )}

            <Environment preset="warehouse" />
          </XR>
        </Suspense>
      </Canvas>

      {/* Brand-compliant loading overlay */}
      <VRSimulatorUI 
        isVR={isVR}
        onExit={() => {
          const duration = Date.now() - sessionStartTime;
          onComplete(85, { duration, vr_mode: isVR });
        }}
      />
    </div>
  );
};

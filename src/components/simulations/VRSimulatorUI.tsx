'use client';

import { Button } from '@/components/ui/button';

interface VRSimulatorUIProps {
  isVR: boolean;
  onExit: () => void;
}

export function VRSimulatorUI({ isVR, onExit }: VRSimulatorUIProps) {
  return (
    <div className="absolute top-4 right-4 z-20">
      <Button onClick={onExit} variant="destructive">
        Exit Simulation
      </Button>
    </div>
  );
}

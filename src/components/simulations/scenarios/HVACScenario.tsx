'use client';

import { Box } from '@react-three/drei';

export function HVACScenario(props: any) {
  return (
    <mesh {...props}>
      <Box args={[1, 1, 1]}>
        <meshStandardMaterial color="orange" />
      </Box>
    </mesh>
  );
}

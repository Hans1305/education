'use client';

import { Box } from '@react-three/drei';

export function ElectricalWiringScenario(props: any) {
  return (
    <mesh {...props}>
      <Box args={[1, 1, 1]}>
        <meshStandardMaterial color="blue" />
      </Box>
    </mesh>
  );
}

type ConveyorKey = keyof Window['conveyor']

const mockAppChannel = {
  version: async () => '0.0.0-browser',
}

const mockWindowChannel = {
  windowInit: async () => ({
    isMaximized: false,
    platform: 'browser' as const,
  }),
  minimize: async () => {},
  maximize: async () => {},
  close: async () => {},
}

const mockConveyor = {
  app: mockAppChannel,
  window: mockWindowChannel,
} as unknown as Window['conveyor']

/**
 * Use the conveyor for inter-process communication
 *
 * @param key - The key of the conveyor object to use
 * @returns The conveyor object or the keyed object
 */
export const useConveyor = <T extends ConveyorKey | undefined = undefined>(
  key?: T
): T extends ConveyorKey ? Window['conveyor'][T] : Window['conveyor'] => {
  const isElectron = typeof window !== 'undefined' && window.conveyor !== undefined
  const conveyor = isElectron ? window.conveyor : mockConveyor

  if (key) {
    return conveyor[key] as any
  }

  return conveyor as any
}

export const StorageWriteNodePorts = {
  In: {
    Data: 'data'
  },
  Out: {
    Data: 'data',
    Error: 'error'
  }
} as const;

export const StorageWriteNodeDefinition = {
  type: 'storage-write',
  ports: {
    inputs: [
      { name: StorageWriteNodePorts.In.Data, label: 'Вход' }
    ],
    outputs: [
      { name: StorageWriteNodePorts.Out.Data, label: 'Результат' },
      { name: StorageWriteNodePorts.Out.Error, label: 'Ошибка' }
    ]
  }
} as const;
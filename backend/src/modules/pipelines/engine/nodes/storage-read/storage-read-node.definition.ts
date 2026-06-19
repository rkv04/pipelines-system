export const StorageReadNodePorts = {
  In: {
    Data: 'data'
  },
  Out: {
    Result: 'result',
    Error: 'error'
  }
} as const;

export const StorageReadNodeDefinition = {
  type: 'storage-read',
  ports: {
    inputs: [
      { name: StorageReadNodePorts.In.Data, label: 'Вход' }
    ],
    outputs: [
      { name: StorageReadNodePorts.Out.Result, label: 'Результат' },
      { name: StorageReadNodePorts.Out.Error, label: 'Ошибка' }
    ]
  }
} as const;
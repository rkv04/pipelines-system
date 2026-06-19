export const ScriptNodePorts = {
  In: {
    Data: 'data'
  },
  Out: {
    Data: 'data',
    Error: 'error'
  }
} as const;

export const ScriptNodeDefenition = {
  type: 'script',
  ports: {
    inputs: [
      { name: ScriptNodePorts.In.Data, label: 'Данные' }
    ],
    outputs: [
      { name: ScriptNodePorts.Out.Data, label: 'Данные' },
      { name: ScriptNodePorts.Out.Error, label: 'Ошибка' }
    ]
  }
} as const;
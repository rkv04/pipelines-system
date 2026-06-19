export const ConditionNodePorts = {
  In: {
    Data: 'data'
  },
  Out: {
    True: 'true',
    False: 'false'
  }
} as const;

export const ConditionNodeDefinitioon = {
  type: 'condition',
  ports: {
    inputs: [
      { name: ConditionNodePorts.In.Data, label: 'Вход' }
    ],
    outputs: [
      { name: ConditionNodePorts.Out.True, label: 'True' },
      { name: ConditionNodePorts.Out.False, label: 'False' }
    ]
  }
} as const;
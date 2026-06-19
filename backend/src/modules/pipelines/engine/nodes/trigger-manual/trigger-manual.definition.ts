export const TriggerManualNodePorts = {
  Out: {
    Data: 'data'
  }
} as const;

export const TriggerManualNodeDefinition = {
  type: 'trigger-manual',
  ports: {
    outputs: [
      { name: TriggerManualNodePorts.Out.Data, label: 'Данные' }
    ]
  }
} as const;
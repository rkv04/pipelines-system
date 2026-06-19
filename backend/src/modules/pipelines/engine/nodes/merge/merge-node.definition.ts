export const MergeNodePorts = {
  Out: {
    Data: 'data'
  }
} as const;

export const MergeNodeDefinition = {
  type: 'merge',
  ports: {
    outputs: [
      { name: MergeNodePorts.Out.Data, label: 'Данные' }
    ]
  }
} as const;
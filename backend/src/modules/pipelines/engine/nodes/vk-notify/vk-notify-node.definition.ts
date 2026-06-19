export const VKNotifyNodePorts = {
  In: {
    Data: 'data'
  },
  Out: {
    Data: 'data'
  }
} as const;

export const VKNotifyNodeDefinition = {
  type: 'vk-notify',
  ports: {
    inputs: [
      { name: VKNotifyNodePorts.In.Data, label: 'Данные' }
    ],
    outputs: [
      { name: VKNotifyNodePorts.Out.Data, label: 'Данные' }
    ]
  }
} as const;
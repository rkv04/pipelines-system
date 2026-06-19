export const EmailNodePorts = {
  In: {
    Data: 'data'
  },
  Out: {
    Data: 'data',
    Error: 'error'
  }
} as const;

export const EmailNodeDefinition = {
  type: 'email',
  ports: {
    inputs: [
      { name: EmailNodePorts.In.Data, label: 'Данные' }
    ],
    outputs: [
      { name: EmailNodePorts.Out.Data, label: 'Данные' },
      { name: EmailNodePorts.Out.Error, label: 'Ошибка' }
    ]
  }
} as const;
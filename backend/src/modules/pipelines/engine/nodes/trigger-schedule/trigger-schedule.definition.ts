export const TriggerScheduleNodePorts = {
  Out: {
    Data: 'data'
  }
} as const;

export const TriggerScheduleNodeDefinition = {
  type: 'trigger-schedule',
  ports: {
    outputs: [
      { name: TriggerScheduleNodePorts.Out.Data, label: 'Данные' }
    ]
  }
} as const;
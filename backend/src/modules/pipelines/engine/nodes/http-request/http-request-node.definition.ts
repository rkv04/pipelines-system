export const HttpRequestNodePorts = {
  In: {
    Data: 'data'
  },
  Out: {
    Result: 'result',
    Error: 'error'
  }
} as const;

export const HttpRequestNodeDefinition = {
  type: 'http',
  displayName: 'HTTP Request',
  description: 'Выполняет HTTP-запрос и возвращает результат',
  ports: {
    inputs: [
      { name: HttpRequestNodePorts.In.Data, label: 'Вход' }
    ],
    outputs: [
      { name: HttpRequestNodePorts.Out.Result, label: 'Результат' },
      { name: HttpRequestNodePorts.Out.Error, label: 'Ошибка' }
    ]
  }
} as const;
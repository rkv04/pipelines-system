

export const PIPELINE_EXECUTION_STATUSES = [
  { status: 'succsess', label: 'Успешно' },
  { status: 'failed', label: 'Ошибка' },
  { status: null, label: 'Не запускался' },
] as const;

export const getPipelineExecutionStatus = (status: string | null) =>
  PIPELINE_EXECUTION_STATUSES.find(t => t.status === status)?.label ?? status;
import { NodeError } from "../../../../common/exceptions/AppErrors.js";
import type { PipelineContext, PipelineData } from "../execution/PipelineContext.js";


export function resolveConfig(
  config: Record<string, unknown>,
  data: PipelineData,
  ctx: PipelineContext
): Record<string, unknown> {
  const errors: string[] = [];
  const result = resolveValue(data, ctx, config, errors) as Record<string, unknown>;
  if (errors.length > 0) {
    throw new NodeError(`Template resolution failed: ${errors.join(', ')}`);
  }
  return result;
};

function resolveValue(data: PipelineData, ctx: PipelineContext, value: unknown, errors: string[]): unknown {
  if (typeof value === 'string') {
    return resolveString(data, ctx, value, errors);
  }
  if (Array.isArray(value)) {
    return value.map(v => resolveValue(data, ctx, v, errors));
  }
  if (typeof value === 'object' && value !== null) {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, resolveValue(data, ctx, v, errors)])
    );
  }
  return value;
};

function resolveString(data: PipelineData, ctx: PipelineContext, value: string, errors: string[]): unknown {
  const fullMatch = value.match(/^\{\{([^}]+)\}\}$/);
  if (fullMatch) {
    return getByPath(data, ctx, fullMatch[1]!.trim(), errors);
  }
  return value.replace(/\{\{([^}]+)\}\}/g, (_, path) => {
    const val = getByPath(data, ctx, path.trim(), errors);
    return val !== undefined ? String(val) : '';
  });
};

function getByPath(data: unknown, ctx: PipelineContext, path: string, errors: string[]): unknown {
  if (path.startsWith('$ctx.')) {
    const ctxPath = path.slice(5);
    const value = ctxPath.split('.').reduce((obj, key) => {
      return obj != null ? (obj as Record<string, unknown>)[key] : undefined;
    }, ctx.meta as unknown);
    
    if (value === undefined) {
      errors.push(`"{{${path}}}" not found in context`);
    }
    return value;
  }

  const value = path.split('.').reduce((obj, key) => {
    return obj != null ? (obj as Record<string, unknown>)[key] : undefined;
  }, data as unknown);
  
  if (value === undefined) {
    errors.push(`"{{${path}}}" not found in data`);
  }
  return value;
};
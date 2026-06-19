import type { ExecutableNode, NodeIdType } from '../base/ExecutableNode.js';
import type { PipelineData, NodeExecutionResult, PipelineContext } from '../../execution/PipelineContext.js';
import { resolveConfig } from '../../config-resolvers/config-resolver.js';
import { ConditionNodeDefinitioon, ConditionNodePorts } from './condition-node.definition.js';
import type { Condition, ConditionNodeConfig } from './condition-node.types.js';
import { NodeError } from '../../../../../common/exceptions/AppErrors.js';


export class ConditionNode implements ExecutableNode {
  public static readonly Type = ConditionNodeDefinitioon.type;
  public static readonly Ports = ConditionNodePorts;

  public constructor(
    public readonly id: NodeIdType,
    public readonly config: ConditionNodeConfig,
    public readonly type: string = ConditionNode.Type,
  ) { };

  public async execute(inputs: Record<string, PipelineData>, ctx: PipelineContext): Promise<NodeExecutionResult> {
    const data = inputs[ConditionNode.Ports.In.Data]!;
    const resolvedConfig = this.resolveNodeConfig(data, ctx);
    const result = this.evaluate(resolvedConfig);

    const outPort = result ? ConditionNode.Ports.Out.True : ConditionNode.Ports.Out.False;
    return {
      data,
      outPort
    };
  }

  private evaluate(resolveConfig: ConditionNodeConfig): boolean {
    const conditionResults: boolean[] = [];
    for (const condition of resolveConfig.conditions) {
      conditionResults.push(this.evaluateCondition(condition));
    }
    return resolveConfig.logic === 'and'
      ? conditionResults.every(item => item === true)
      : conditionResults.some(item => item === true);
  }

  private evaluateCondition(condition: Condition): boolean {
    const left = this.toComparable(condition.left);
    const right = this.toComparable(condition.right);

    switch (condition.operator) {
      case 'eq': return left === right;
      case 'neq': return left !== right;
      case 'gt': return left > right;
      case 'gte': return left >= right;
      case 'lt': return left < right;
      case 'lte': return left <= right;
      case 'contains': return String(left).includes(String(right));
      default:
        throw new Error(`Unknown operator: ${condition.operator}`);
    }
  }

  private resolveNodeConfig(data: PipelineData, ctx: PipelineContext): ConditionNodeConfig {
    return resolveConfig(
      this.config as Record<string, unknown>,
      data,
      ctx
    ) as ConditionNodeConfig;
  }

  private toComparable(value: unknown): string | number | boolean {
    if (typeof value === 'boolean' || typeof value === 'number') {
      return value;
    }

    if (typeof value === 'string') {
      const trimmed = value.trim();
      const lower = trimmed.toLowerCase();
      if (lower === 'true') return true;
      if (lower === 'false') return false;

      const num = Number(trimmed);
      return isNaN(num) ? value : num;
    }

    throw new NodeError(`Type ${typeof value} is not comparable`);
  }
};
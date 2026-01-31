export type {
  SourceFile,
  CompileRequest,
  CompileResult,
  ExecutionResult,
  EnvironmentStatus,
} from "types/index";

export { CompilerError } from "error";

export function log(message: string) {
  console.log(`[LOG]: ${message}`);
}

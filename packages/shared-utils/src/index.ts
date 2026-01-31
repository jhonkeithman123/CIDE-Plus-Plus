export type {
  SourceFile,
  CompileRequest,
  CompileResult,
  ExecutionResult,
  EnvironmentStatus,
} from "types/index";

export { CompilerError } from "types/error";

export function log(message: string) {
  console.log(`[LOG]: ${message}`);
}

export type { MessageBox, MessageBoxType } from "types/messageBox";

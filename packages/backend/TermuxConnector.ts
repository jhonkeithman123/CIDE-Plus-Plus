import { CompilerError } from "shared-utils";
import {
  CompileRequest,
  CompileResult,
  ExecutionResult,
  EnvironmentStatus,
} from "shared-utils";
import { spawn } from "bun";

export class TermuxConnector {
  private termuxPath: string;

  constructor(termuxPath: string = "/data/data/com.termux/files/home") {
    this.termuxPath = termuxPath;
  }

  // Check if Termux + Clang is installed
  async checkEnvironment(): Promise<EnvironmentStatus> {
    try {
      const proc = spawn(["clang", "--version"]);
      const exitCode = await proc.exited;
      const stdout = await new Response(proc.stdout).text();

      return {
        termuxInstalled: true,
        cleanInstalled: exitCode === 0,
        version: stdout,
      };
    } catch (e) {
      throw new CompilerError(
        "ENV_CHECK_FAILED",
        "Failed to check Termux/Clang environment.",
        { error: e },
      );
    }
  }

  // Compile a source file
  async compile(request: CompileRequest): Promise<CompileResult> {
    try {
      const outputBinary = request.file.path.replace(/\.(c|cpp)$/, "");
      const args = [
        request.file.path,
        "-o",
        outputBinary,
        ...(request.flags || []),
      ];

      const proc = spawn(["clang", ...args]);
      const exitCode = await proc.exited;
      const stdout = await new Response(proc.stdout).text();
      const stderr = await new Response(proc.stderr).text();

      return {
        success: exitCode === 0,
        binaryPath: exitCode === 0 ? outputBinary : undefined,
        logs: stderr || stdout,
      };
    } catch (e) {
      throw new CompilerError(
        "COMPILATION_FAILED",
        "Compilation failed in Termux.",
        { file: request.file, error: e },
      );
    }
  }

  // Run a compiled binary
  async run(binaryPath: string): Promise<ExecutionResult> {
    try {
      const proc = spawn([binaryPath]);
      const exitCode = await proc.exited;
      const stdout = await new Response(proc.stdout).text();
      const stderr = await new Response(proc.stderr).text();

      return {
        success: exitCode === 0,
        output: stdout,
        error: exitCode === 0 ? undefined : stderr,
      };
    } catch (e) {
      throw new CompilerError(
        "RUNTIME_ERROR",
        "Failed to run binary in Termux.",
        { binaryPath, error: e },
      );
    }
  }
}

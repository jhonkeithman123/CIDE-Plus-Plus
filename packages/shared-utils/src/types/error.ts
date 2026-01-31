export class CompilerError extends Error {
  code: string; // Short identifier (e.g., "ENV_NOT_FOUND", "COMPILATION_FAILED")
  details?: unknown; // optional extra info (logs, paths, etc.)
  timestamp: Date; // when the error occurred

  constructor(code: string, message: string, details?: unknown) {
    (super(message), (this.name = "CompileError"));
    this.code = code;
    this.details = details;
    this.timestamp = new Date();
  }

  // Uniform response format
  toResponse() {
    return {
      success: false,
      error: {
        code: this.code,
        message: this.message,
        details: this.details,
        timestamp: this.timestamp.toISOString(),
      },
    };
  }
}

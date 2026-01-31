// Represents a source file (C or C++)
export type SourceFile = {
  id: string; // Unique identifier
  name: string; // filename (hello.c, main.cpp)
  language: "c" | "cpp"; // file extensions c = c, cpp = c++
  content: string; // source code
  path: string; // absolute path in shared storage
};

// Request to compile file
export type CompileRequest = {
  file: SourceFile;
  flags?: string[]; // Optional compiler flags (e.g., ["-Wall, "-02])
};

// Result of compilation
export type CompileResult = {
  success: boolean;
  binaryPath?: string; // path to compiled binary if success
  logs: string; // runtime error if any
};

// Result of running a compiled binary
export type ExecutionResult = {
  success: boolean;
  output: string; // Program output (stdout)
  error?: string; // runtime error if any
};

// Environment status (Termux + Clang)
export type EnvironmentStatus = {
  termuxInstalled: boolean;
  clangInstalled: boolean;
  version?: string; // clang version if available
};

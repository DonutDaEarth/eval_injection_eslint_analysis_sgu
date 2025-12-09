export class ExecutionResult {
  constructor(output) {
    this.output = output;
    this.time = new Date().toISOString();
  }
}

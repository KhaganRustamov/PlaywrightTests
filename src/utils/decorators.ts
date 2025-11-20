import { test } from "@playwright/test";

// Decorator for class methods
function step(stepName?: string) {
  // Return the original decorator
  return function decorator(
    target: Function,
    context: ClassMethodDecoratorContext
  ) {
    return function replacementMethod(...args: any) {
      // Use `stepName` when it's defined or
      // fall back to class name / method name
      const name =
        stepName || `${this.constructor.name + "." + (context.name as string)}`;
      return test.step(name, async () => {
        return await target.call(this, ...args);
      });
    };
  };
}

// Decorator for helpers
function stepFn(name: string, fn: (...args: any[]) => Promise<any>) {
  return async (...args: any[]) => {
    return await test.step(name, async () => {
      return await fn(...args);
    });
  };
}

export { step, stepFn };

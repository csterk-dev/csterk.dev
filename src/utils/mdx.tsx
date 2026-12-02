import * as runtime from "react/jsx-runtime";
import type { ComponentType } from "react";

/** Turns the function-body code Velite compiles for an MDX file into a component. Works in server and client components. */
export const getMDXComponent = (code: string): ComponentType<{ components?: Record<string, ComponentType<any>> }> => {
  // eslint-disable-next-line @typescript-eslint/no-implied-eval, no-new-func
  const run = new Function(code) as (scope: typeof runtime) => { default: ComponentType<any> };
  return run(runtime).default;
};

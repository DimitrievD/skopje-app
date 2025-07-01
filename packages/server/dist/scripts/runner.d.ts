#!/usr/bin/env node
/**
 * Script runner utility for backend operations
 * Provides a unified interface to run various backend scripts
 */
declare class ScriptRunner {
    private scripts;
    listScripts(): void;
    runScript(scriptName: string, args?: string[]): Promise<void>;
}
export { ScriptRunner };
//# sourceMappingURL=runner.d.ts.map
declare module "claude-code" {
    interface PluginState {
        hud: {
            claude: {
                measuredAt: number;

                model?: {
                    // The model the session is set to, as `$.session.model()`
                    // reads it.
                    session?: string;

                    // The model the latest main-loop request went to. It can
                    // differ from `session` (a model that switches by mode, a
                    // fallback), so the bar shows it when there is one.
                    request?: string;
                };

                contextWindow: {
                    usedPercent?: number;
                    used?: number;
                    total: number;
                };
                costUsd?: number;

                rateLimit: Partial<
                    Record<
                        "fiveHour" | "sevenDay" | "spend",
                        { percentUsed: number; resetsAtMillis?: number }
                    >
                >;
            };

            workspace: {
                cwd: string;
                git: {
                    ref?: { kind: "branch" | "tag" | "sha"; name: string };
                    dirty?: { value: number; truncated: boolean };
                    ahead?: number;
                    behind?: number;
                };
            };
        };
    }
}



import { tool } from 'ai';
import { z } from 'zod';

export const dateTimeTool = tool({
    description: 'Get the current date and time.',
    inputSchema: z.object({}),
    execute: async () => {
        return {
            dateTime: new Date().toISOString(),
        };
    },
});

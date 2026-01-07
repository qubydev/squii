import { tool } from "@langchain/core/tools";
import * as z from "zod";
import { db } from "@/db";
import { sql } from "drizzle-orm";

export const runSQL = tool(async ({ query }: { query: string }) => {
    try {
        const result = await db.execute(sql.raw(query))
        return result
    } catch (error: any) {
        const cause = error?.cause;

        return {
            error: {
                message: cause?.message ?? error.message,
                code: cause?.code,
                severity: cause?.severity
            }
        }
    }
}, {
    name: "runSQL",
    description: "Execute a SQL query against the database and return the results as JSON.",
    schema: z.object({
        query: z.string().describe("The SQL query to execute"),
    })
});
import { tool } from "@langchain/core/tools";
import * as z from "zod";
import { db } from "@/db";
import { sql } from "drizzle-orm";

export const runSQL = tool(async ({ query }: { query: string }) => {
    const result = await db.execute(sql.raw(query));
    return JSON.stringify(result);
}, {
    name: "runSQL",
    description: "Execute a SQL query against the database and return the results as JSON.",
    schema: z.object({
        query: z.string().describe("The SQL query to execute"),
    }),
});
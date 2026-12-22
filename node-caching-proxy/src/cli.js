#!/usr/bin/env node


import { Command } from "commander"
import { clearCache } from "./cache.js";
import { startServer } from "./server.js";


let program = new Command();

program
    .name("caching-proxy")
    .description("Caching proxy CLI Tools")
    .option("--port <port>", "")
    .option("--origin <origin>", "")
    .option("--clear-cache", "Clear the Cache")

program.parse(process.argv)

// console.log("Process: ", process, "\n Program: ", program)

let options = program.opts();

if (options.clearCache) {
    clearCache();
    process.exit(0);
}

if (!options?.port || !options?.origin) {
    console.error(
        "Error: Both --port and --origin are required."
    );

    program.help({ error: true });
}

const port = Number(options.port);

if (
    !Number.isInteger(port) ||
    port < 1 ||
    port > 65535
) {
    console.error("Error: Invalid port number.");
    process.exit(1);
}

let origin;

try {
    origin = new URL(options?.origin)

    if (!["http:", "https:"].includes(origin.protocol)) {
        throw new Error("Invalid protocol");
    }

    origin = origin.origin
} catch (error) {
    console.error("Error: Please provide a valid HTTP or HTTPS origin URL.");
    process.exit(1);
}

startServer(port, origin);
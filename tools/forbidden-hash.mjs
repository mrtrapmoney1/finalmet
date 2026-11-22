// Prints the fingerprint for a name to add to lib/forbidden.mjs.
// Usage: node scripts/forbidden-hash.mjs "Some Name"
import { fingerprint } from "../lib/forbidden.mjs";
for (const name of process.argv.slice(2)) console.log(`"${fingerprint(name)}",`);

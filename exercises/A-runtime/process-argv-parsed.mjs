import process from 'node:process';
import { parseArgs } from 'node:util';

const { values, positionals } = parseArgs({
  args: process.argv.slice(2),  // 跳过 argv[0] 和 argv[1]
  options: {
    port:    { type: 'string', short: 'p' },
    verbose: { type: 'boolean', short: 'v' },
  },
  allowPositionals: true,
});

console.log('values:    ', values);
console.log('positionals:', positionals);

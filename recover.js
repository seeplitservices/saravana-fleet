const fs = require('fs');
const readline = require('readline');

async function extractFiles() {
  const rl = readline.createInterface({
    input: fs.createReadStream('C:/Users/ACER/.gemini/antigravity/brain/abffae59-c096-4870-b397-3bc650d91a07/.system_generated/logs/transcript_full.jsonl'),
    crlfDelay: Infinity
  });

  let lastPageBuilder = null;
  let lastMultiPages = null;
  let lastServer = null;

  for await (const line of rl) {
    if (!line.trim()) continue;
    try {
      const obj = JSON.parse(line);
      const calls = obj.tool_calls || [];
      for (const call of calls) {
        const fn = call.name || (call.function && call.function.name);
        const args = call.args || (call.function && call.function.arguments);
        const parsedArgs = typeof args === 'string' ? JSON.parse(args) : args;
        if (!parsedArgs) continue;

        if (fn === 'write_file') {
          if (parsedArgs.Path && parsedArgs.Path.endsWith('page_builder.js')) {
            lastPageBuilder = parsedArgs.Content;
          }
          if (parsedArgs.Path && parsedArgs.Path.endsWith('create_all_multi_pages.js')) {
            lastMultiPages = parsedArgs.Content;
          }
          if (parsedArgs.Path && parsedArgs.Path.endsWith('server.cjs')) {
            lastServer = parsedArgs.Content;
          }
        }
      }
    } catch (e) {}
  }

  console.log('Found page_builder.js:', !!lastPageBuilder);
  console.log('Found create_all_multi_pages.js:', !!lastMultiPages);
  console.log('Found server.cjs:', !!lastServer);

  if (lastPageBuilder) fs.writeFileSync('page_builder.js', lastPageBuilder, 'utf8');
  if (lastMultiPages) fs.writeFileSync('create_all_multi_pages.js', lastMultiPages, 'utf8');
  if (lastServer) fs.writeFileSync('server.cjs', lastServer, 'utf8');
}

extractFiles().catch(console.error);

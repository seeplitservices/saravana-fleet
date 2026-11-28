const fs = require('fs');
const readline = require('readline');

async function recover3d() {
  const rl = readline.createInterface({
    input: fs.createReadStream('C:/Users/ACER/.gemini/antigravity/brain/abffae59-c096-4870-b397-3bc650d91a07/.system_generated/logs/transcript_full.jsonl'),
    crlfDelay: Infinity
  });

  let lastStudio = null;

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

        if (fn === 'write_file' && parsedArgs.Path && parsedArgs.Path.endsWith('generate_3d_studio.js')) {
          lastStudio = parsedArgs.Content;
        }
      }
    } catch (e) {}
  }

  console.log('Found generate_3d_studio.js:', !!lastStudio);
  if (lastStudio) fs.writeFileSync('generate_3d_studio.js', lastStudio, 'utf8');
}

recover3d().catch(console.error);

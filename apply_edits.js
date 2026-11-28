const fs = require('fs');
const readline = require('readline');

async function applyEdits() {
  const rl = readline.createInterface({
    input: fs.createReadStream('C:/Users/ACER/.gemini/antigravity/brain/abffae59-c096-4870-b397-3bc650d91a07/.system_generated/logs/transcript_full.jsonl'),
    crlfDelay: Infinity
  });

  const edits = [];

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

        if (fn === 'edit_file') {
          edits.push(parsedArgs);
        }
      }
    } catch (e) {}
  }

  console.log('Total edits found:', edits.length);
  for (const edit of edits) {
    const filename = edit.Path.split(/[\\/]/).pop();
    if (fs.existsSync(filename)) {
      let content = fs.readFileSync(filename, 'utf8');
      if (content.includes(edit.Target)) {
        content = content.replace(edit.Target, edit.Replacement);
        fs.writeFileSync(filename, content, 'utf8');
        console.log('Applied edit to', filename);
      } else {
        console.log('Target not found in', filename);
      }
    }
  }
}

applyEdits().catch(console.error);

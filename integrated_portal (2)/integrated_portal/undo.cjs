const fs = require('fs');
const transcriptPath = 'C:/Users/Devakumar/.gemini/antigravity-ide/brain/1e38bff7-c51c-4249-8884-ca78b5dc2107/.system_generated/logs/transcript_full.jsonl';
const lines = fs.readFileSync(transcriptPath, 'utf-8').split('\n');

const edits = [];

for (const line of lines) {
  if (!line) continue;
  try {
    const data = JSON.parse(line);
    if (data.type === 'PLANNER_RESPONSE' && data.tool_calls) {
      for (const tc of data.tool_calls) {
        if (tc.name === 'multi_replace_file_content' || tc.name === 'replace_file_content' || tc.name === 'default_api:multi_replace_file_content' || tc.name === 'default_api:replace_file_content') {
           const args = tc.args || tc.arguments;
           edits.push({ type: 'edit', args });
        }
      }
    }
  } catch(e) {}
}

edits.reverse();

let revertedCount = 0;
for (const edit of edits) {
    const args = edit.args;
    let targetFile = args.TargetFile;
    if (!targetFile) continue;
    if (targetFile.startsWith('"') && targetFile.endsWith('"')) {
      targetFile = JSON.parse(targetFile);
    }
    
    if (!fs.existsSync(targetFile)) continue;
    
    let content = fs.readFileSync(targetFile, 'utf-8');
    
    if (args.ReplacementChunks) {
        let chunks = args.ReplacementChunks;
        if (typeof chunks === 'string') {
          chunks = JSON.parse(chunks);
        }
        for (const chunk of chunks) {
            const target = chunk.TargetContent;
            const replacement = chunk.ReplacementContent;
            if (content.includes(replacement)) {
                content = content.replace(replacement, target);
            }
        }
    } else if (args.ReplacementContent && args.TargetContent) {
        const target = args.TargetContent;
        const replacement = args.ReplacementContent;
        if (content.includes(replacement)) {
            content = content.replace(replacement, target);
        }
    }
    
    fs.writeFileSync(targetFile, content, 'utf-8');
    revertedCount++;
}

console.log('Reverted ' + revertedCount + ' file modifications.');

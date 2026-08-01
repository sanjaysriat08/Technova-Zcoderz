const fs = require('fs');
const fp = 'd:/AntiGravity/campus-voice-portal/integrated_portal/src/modules/admin/components/timeline/ComplaintTimelinePage.tsx';
let content = fs.readFileSync(fp, 'utf-8');

const marker = '{/* STEP 2 PANEL: Moderator Approval Status */}';
const importMarker = 'import React, { useState } from \\'react\\';';

if (content.startsWith(marker)) {
    const endOfBlock = content.indexOf('import React');
    if (endOfBlock !== -1) {
        const blockToMove = content.substring(0, endOfBlock);
        content = content.substring(endOfBlock);
        
        let insertIndex = content.indexOf('{/* STEP 3');
        if (insertIndex === -1) {
            insertIndex = content.indexOf('{/* STEP 2');
        }
        if (insertIndex === -1) {
            insertIndex = content.indexOf('3\\n              </div>');
            if (insertIndex !== -1) {
                 insertIndex = content.lastIndexOf('{/* STEP', insertIndex);
            }
        }
        
        if (insertIndex !== -1) {
             content = content.substring(0, insertIndex) + blockToMove + '\\n        ' + content.substring(insertIndex);
             fs.writeFileSync(fp, content, 'utf-8');
             console.log('Fixed file.');
        } else {
             console.log('Could not find insert index.');
        }
    }
} else {
    // If it was already moved but the import is messed up or it's somewhere else
    console.log('File does not start with marker.');
}

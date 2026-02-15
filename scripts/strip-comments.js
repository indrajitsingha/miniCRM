import fs from 'fs/promises';
import path from 'path';

/**
 * Removes comments from a string while preserving strings and template literals.
 * Handles // single line, /* multi-line *\/, and JSX {/* comments *\/
 */
function stripComments(source) {
    let result = '';
    let i = 0;
    const len = source.length;
    let state = 'default'; // default, string, template_literal, single_comment, multi_comment

    let stringChar = '';

    while (i < len) {
        const char = source[i];
        const nextChar = source[i + 1];

        if (state === 'default') {
            if (char === '/' && nextChar === '/') {
                state = 'single_comment';
                i++;
            } else if (char === '/' && nextChar === '*') {
                state = 'multi_comment';
                i++;
            } else if (char === '{' && nextChar === '/' && source[i + 2] === '*') {
                // JSX Comment {/* ... */}
                state = 'jsx_comment';
                i += 2;
            } else if (char === "'" || char === '"') {
                state = 'string';
                stringChar = char;
                result += char;
            } else if (char === '`') {
                state = 'template_literal';
                result += char;
            } else {
                result += char;
            }
        } else if (state === 'single_comment') {
            if (char === '\n' || char === '\r') {
                state = 'default';
                result += char;
            }
        } else if (state === 'multi_comment') {
            if (char === '*' && nextChar === '/') {
                state = 'default';
                i++;
            }
        } else if (state === 'jsx_comment') {
            if (char === '*' && nextChar === '/' && source[i + 2] === '}') {
                state = 'default';
                i += 2;
            }
        } else if (state === 'string') {
            result += char;
            if (char === stringChar && source[i - 1] !== '\\') {
                state = 'default';
            }
        } else if (state === 'template_literal') {
            result += char;
            if (char === '`' && source[i - 1] !== '\\') {
                state = 'default';
            }
        }
        i++;
    }
    return result;
}

async function processDirectory(dir) {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            await processDirectory(fullPath);
        } else if (entry.isFile()) {
            const ext = path.extname(entry.name);
            if (['.ts', '.tsx', '.js', '.jsx', '.css'].includes(ext)) {
                console.log(`Processing: ${fullPath}`);
                const content = await fs.readFile(fullPath, 'utf8');
                const stripped = stripComments(content);
                await fs.writeFile(fullPath, stripped, 'utf8');
            }
        }
    }
}

const targetDir = path.resolve(process.argv[2] || './src');
console.log(`Starting comment removal in ${targetDir}...`);
processDirectory(targetDir).then(() => {
    console.log('Finished removing comments.');
}).catch(err => {
    console.error('Error:', err);
    process.exit(1);
});

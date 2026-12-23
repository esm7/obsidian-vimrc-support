// All Ex commands that take key-sequence arguments where <leader> should be expanded.
// This is broader than mappingCommands because CodeMirror supports more mapping variants.
const leaderMapCommands: string[] = [
	"map", "nmap", "imap", "vmap", "omap",
	"noremap", "nnoremap", "vnoremap", "inoremap", "onoremap",
	"unmap", "iunmap", "nunmap", "vunmap",
];

export function parseLeaderDirective(line: string): string | null {
	// Match: let mapleader = "x" or let mapleader = 'x'
	// Case-insensitive on "let mapleader" to be forgiving, matching Vim behavior.
	const match = line.match(/^\s*let\s+mapleader\s*=\s*["'](.+?)["']\s*$/i);
	// CodeMirror splits mapping arguments on whitespace, so a literal space has to be written as <Space>.
	return match ? match[1].replace(/ /g, "<Space>") : null;
}

export function substituteLeader(line: string, leaderKey: string): string {
	const trimmed = line.trim();
	const firstSpace = trimmed.indexOf(" ");
	if (firstSpace === -1) return line;
	const command = trimmed.substring(0, firstSpace);
	if (!leaderMapCommands.includes(command)) return line;
	// Replace all occurrences of <leader> (case-insensitive) with the leader key.
	return line.replace(/<leader>/gi, leaderKey);
}

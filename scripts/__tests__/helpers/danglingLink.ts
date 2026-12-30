import { symlinkSync } from 'fs'
import { dirname, join } from 'path'

// A Windows junction needs no symlink privilege and still exposes the link to lstat
// while reads through the missing target fail.
export function createDanglingLink (file: string): void {
  symlinkSync(join(dirname(file), 'missing.ts'), file, process.platform === 'win32' ? 'junction' : 'file')
}

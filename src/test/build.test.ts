import { describe, it, expect } from 'vitest';
import { execSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = resolve(__dirname, '..', '..');

describe('Build Verification', () => {
  describe('TypeScript compilation', () => {
    it('passes type checking with no errors', () => {
      // Use tsconfig.app.json which only covers src/ app code (not test files)
      expect(() => {
        execSync('npx tsc --noEmit -p tsconfig.app.json', {
          cwd: PROJECT_ROOT,
          stdio: 'pipe',
          timeout: 60000,
        });
      }).not.toThrow();
    });
  });

  describe('Vite production build', () => {
    it('produces a dist directory with index.html and assets', () => {
      execSync('npx vite build', {
        cwd: PROJECT_ROOT,
        stdio: 'pipe',
        timeout: 60000,
      });

      expect(existsSync(resolve(PROJECT_ROOT, 'dist'))).toBe(true);
      expect(existsSync(resolve(PROJECT_ROOT, 'dist', 'index.html'))).toBe(true);
      expect(existsSync(resolve(PROJECT_ROOT, 'dist', 'assets'))).toBe(true);
    });
  });
});

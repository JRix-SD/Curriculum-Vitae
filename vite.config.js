import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const repositoryName = process.env.GITHUB_REPOSITORY?.split('/').at(-1);
const base = repositoryName && !repositoryName.toLowerCase().endsWith('.github.io')
  ? '/' + repositoryName + '/'
  : '/';

export default defineConfig({
  plugins: [react()],
  base,
});
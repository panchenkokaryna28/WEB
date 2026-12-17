import { defineConfig } from 'vite';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = dirname(fileURLToPath(import.meta.url));
const sourceRoot = resolve(projectRoot, 'src');

export default defineConfig({
      base: '/WEB/',
  root: sourceRoot,

  build: {
    rollupOptions: {
      input: {
        home: resolve(sourceRoot, 'index.html'),
        courses: resolve(sourceRoot, 'courses.html'),
        courseDetails: resolve(sourceRoot, 'course-details.html'),
        enrollment: resolve(sourceRoot, 'enrollment.html'),
      },
    },
  },
});
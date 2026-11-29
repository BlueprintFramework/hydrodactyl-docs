import { defineDocs, defineConfig } from 'fumadocs-mdx/config';

export const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    // exposes page.data.lastModified (from git history)
    lastModified: true,
  },
});

export default defineConfig({
  mdxOptions: {
    // MDX options
  },
});

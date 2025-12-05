import { defineCollection, z } from 'astro:content';

// Define what information each blog post should have
const blogCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.date(),
    description: z.string(),
    image: z.string().optional(),
  }),
});

// Export your collection
export const collections = {
  'blog': blogCollection,
};

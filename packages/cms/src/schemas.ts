/**
 * Sanity schema definitions — copy these into your Sanity studio's
 * `schemas/` directory.
 *
 * NOTE: This file is plain JS objects (not the Sanity-flavored TS types)
 * so the package doesn't pull in `sanity` (heavy editor dependency) at
 * runtime. Studio devs install `sanity` themselves and import these as
 * data definitions; runtime callers (the Next app) only use the typed
 * loaders in `./adapters`.
 */

export const serviceSchema = {
  name: 'service',
  title: 'Service',
  type: 'document',
  fields: [
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name' },
      validation: (R: { required: () => unknown }) => R.required(),
    },
    {
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (R: { required: () => unknown }) => R.required(),
    },
    { name: 'description', title: 'Description', type: 'text', rows: 2 },
    { name: 'longDescription', title: 'Long description (markdown)', type: 'text', rows: 8 },
    { name: 'price', title: 'Price (IDR)', type: 'number' },
    { name: 'priceLabel', title: 'Price label (override)', type: 'string' },
    { name: 'image', title: 'Image', type: 'image' },
    { name: 'imageAlt', title: 'Image alt text', type: 'string' },
    { name: 'category', title: 'Category', type: 'string' },
    { name: 'icon', title: 'Lucide icon name', type: 'string' },
  ],
} as const;

export const productSchema = {
  name: 'product',
  title: 'Product',
  type: 'document',
  fields: [
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name' },
      validation: (R: { required: () => unknown }) => R.required(),
    },
    {
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (R: { required: () => unknown }) => R.required(),
    },
    { name: 'description', title: 'Description', type: 'text', rows: 2 },
    {
      name: 'price',
      title: 'Price (IDR)',
      type: 'number',
      validation: (R: { required: () => unknown }) => R.required(),
    },
    { name: 'compareAtPrice', title: 'Compare-at price', type: 'number' },
    { name: 'images', title: 'Images', type: 'array', of: [{ type: 'image' }] },
    { name: 'inStock', title: 'In stock', type: 'boolean', initialValue: true },
    { name: 'category', title: 'Category', type: 'string' },
    { name: 'tags', title: 'Tags', type: 'array', of: [{ type: 'string' }] },
  ],
} as const;

export const testimonialSchema = {
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Customer name',
      type: 'string',
      validation: (R: { required: () => unknown }) => R.required(),
    },
    { name: 'role', title: 'Role / context', type: 'string' },
    {
      name: 'text',
      title: 'Quote',
      type: 'text',
      rows: 3,
      validation: (R: { required: () => unknown }) => R.required(),
    },
    { name: 'rating', title: 'Rating (1-5)', type: 'number', initialValue: 5 },
    { name: 'avatar', title: 'Avatar', type: 'image' },
    { name: 'date', title: 'Date', type: 'date' },
  ],
} as const;

export const faqSchema = {
  name: 'faq',
  title: 'FAQ',
  type: 'document',
  fields: [
    {
      name: 'question',
      title: 'Question',
      type: 'string',
      validation: (R: { required: () => unknown }) => R.required(),
    },
    {
      name: 'answer',
      title: 'Answer',
      type: 'text',
      rows: 4,
      validation: (R: { required: () => unknown }) => R.required(),
    },
    { name: 'category', title: 'Category', type: 'string' },
  ],
} as const;

export const blogPostSchema = {
  name: 'blogPost',
  title: 'Blog Post',
  type: 'document',
  fields: [
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title' },
      validation: (R: { required: () => unknown }) => R.required(),
    },
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (R: { required: () => unknown }) => R.required(),
    },
    { name: 'description', title: 'Excerpt', type: 'text', rows: 2 },
    {
      name: 'date',
      title: 'Published date',
      type: 'datetime',
      validation: (R: { required: () => unknown }) => R.required(),
    },
    { name: 'author', title: 'Author', type: 'string' },
    { name: 'image', title: 'Hero image', type: 'image' },
    { name: 'tags', title: 'Tags', type: 'array', of: [{ type: 'string' }] },
    {
      name: 'body',
      title: 'Body (Portable Text)',
      type: 'array',
      of: [{ type: 'block' }, { type: 'image' }],
    },
  ],
} as const;

export const teamMemberSchema = {
  name: 'teamMember',
  title: 'Team Member',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (R: { required: () => unknown }) => R.required(),
    },
    {
      name: 'role',
      title: 'Role / specialisation',
      type: 'string',
      validation: (R: { required: () => unknown }) => R.required(),
    },
    { name: 'bio', title: 'Bio', type: 'text', rows: 4 },
    { name: 'photo', title: 'Photo', type: 'image' },
    { name: 'photoAlt', title: 'Photo alt text', type: 'string' },
    { name: 'credentials', title: 'Credentials (YMYL)', type: 'array', of: [{ type: 'string' }] },
  ],
} as const;

/** Convenience: array of all schemas for `schemas: { types: schemas.all }` in studio. */
export const allSchemas = [
  serviceSchema,
  productSchema,
  testimonialSchema,
  faqSchema,
  blogPostSchema,
  teamMemberSchema,
];

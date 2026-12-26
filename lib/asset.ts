// next/image and plain <a> tags don't add the base path to files in /public.
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ''}${path}`;

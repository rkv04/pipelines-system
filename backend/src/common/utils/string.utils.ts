import slugify from 'slugify';


export const getSafeFileName = (name: string, extension: string = 'json'): string => {
  const slug = slugify(name, {
    replacement: '-',
    remove: /[*+~.()'"!:@]/g,
    lower: true,
    strict: true,
    locale: 'ru'
  });

  return `${slug}.${extension}`;
};
/** Prefix an internal path with the site's base, so the site also works from a project repo. */
export const url = (path = '/') =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;

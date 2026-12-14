// Markdown images are scoped by Rspress; literal MDX <img> tags need explicit paths.
export function scopeImagePaths(source, project) {
  return source.replace(
    /^([ \t]*)(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1\2[ \t]*(?:\n|$)|(`+)[^\n]*?\3|<(?:img|a)\b[^>]*>/gm,
    (token) => {
      if (token.startsWith("<img"))
        return token.replace(
          /(\bsrc\s*=\s*)(["'])(.*?)\2/g,
          (attribute, prefix, _quote, url) => {
            if (!url.startsWith("/img/") && !url.startsWith(`/${project}/img/`))
              return attribute;
            const scoped = url.startsWith("/img/") ? `/${project}${url}` : url;
            // Deployment URLs are not paths inside public/. Validate them in verify:build.
            return `${prefix}{${JSON.stringify(scoped)}}`;
          },
        );
      // Static downloads live at the site root upstream, but each product is
      // its own site here.
      if (token.startsWith("<a"))
        return token.replace(
          /(\bhref\s*=\s*)(["'])(\/files\/.*?)\2/g,
          (attribute, prefix, _quote, url) =>
            `${prefix}{${JSON.stringify(`/${project}${url}`)}}`,
        );
      return token;
    },
  );
}

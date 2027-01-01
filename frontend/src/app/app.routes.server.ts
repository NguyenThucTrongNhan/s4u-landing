import { inject } from '@angular/core';
import { PrerenderFallback, RenderMode, ServerRoute } from '@angular/ssr';
import { ArticleService } from './core/services/article.service';
import { ProductService } from './core/services/product.service';

// Build-time HTML for the published catalog only. Unknown slugs are not indexable.
export const serverRoutes: ServerRoute[] = [
  {
    path: 'articles/:slug',
    renderMode: RenderMode.Prerender,
    fallback: PrerenderFallback.None,
    async getPrerenderParams() {
      return inject(ArticleService).getAllSlugs().map(slug => ({ slug }));
    },
  },
  {
    path: 'products/:slug',
    renderMode: RenderMode.Prerender,
    fallback: PrerenderFallback.None,
    async getPrerenderParams() {
      return inject(ProductService).getAllSlugs().map(slug => ({ slug }));
    },
  },
  ...['', 'articles', 'products', 'demo', 'about', 'privacy-policy'].map(path => ({
    path,
    renderMode: RenderMode.Prerender as const,
  })),
  { path: '**', renderMode: RenderMode.Client },
];

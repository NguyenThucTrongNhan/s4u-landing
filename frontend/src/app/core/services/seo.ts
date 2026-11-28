import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class Seo {
  private title = inject(Title);
  private meta = inject(Meta);
  private doc = inject(DOCUMENT);

  setPage(pageTitle: string, description: string, keywords = '', indexable = true) {
    const url = `https://solution4u.top${this.doc.location.pathname}`;
    let canonical = this.doc.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = this.doc.createElement('link');
      canonical.rel = 'canonical';
      this.doc.head.appendChild(canonical);
    }
    canonical.href = url;
    this.meta.updateTag({ property: 'og:url', content: url });
    this.doc.getElementById('article-schema')?.remove();
    this.meta.updateTag({ name: 'robots', content: indexable ? 'index, follow' : 'noindex, follow' });
    this.meta.updateTag({ property: 'og:site_name', content: 'S4U' });
    this.title.setTitle(pageTitle);

    this.meta.updateTag({ name: 'description', content: description });
    if (keywords) {
      this.meta.updateTag({ name: 'keywords', content: keywords });
    } else {
      this.meta.removeTag('name=keywords');
    }

    // Open Graph
    this.meta.updateTag({ property: 'og:title', content: pageTitle });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:type', content: 'website' });

    // Twitter
    this.meta.updateTag({ name: 'twitter:card', content: 'summary' });
    this.meta.updateTag({ name: 'twitter:title', content: pageTitle });
    this.meta.updateTag({ name: 'twitter:description', content: description });
  }

  setArticle(headline: string, description: string, author: string, datePublished: string, slug: string) {
    this.setPage(headline, description);
    this.meta.updateTag({ property: 'og:type', content: 'article' });

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline,
      description,
      author: { '@type': 'Person', name: author },
      datePublished,
      url: `${this.doc.location.origin}/articles/${slug}`,
      publisher: {
        '@type': 'Organization',
        name: 'S4U',
        url: this.doc.location.origin,
      },
    };
    this.injectJsonLd('article-schema', schema);
  }

  setOrganizationSchema() {
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'S4U',
      url: this.doc.location.origin,
      description: 'Giải pháp quản lý công việc và tài liệu.',

      contactPoint: {
        '@type': 'ContactPoint',
        email: 'nhan.nguyen@solution4u.top',
        contactType: 'customer support',
      },
    };
    this.injectJsonLd('org-schema', schema);
  }

  private injectJsonLd(id: string, schema: object) {
    let el = this.doc.getElementById(id);
    if (!el) {
      el = this.doc.createElement('script');
      el.id = id;
      (el as HTMLScriptElement).type = 'application/ld+json';
      this.doc.head.appendChild(el);
    }
    el.textContent = JSON.stringify(schema);
  }
}


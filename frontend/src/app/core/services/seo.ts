import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';
import { SITE } from '../config/site';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class Seo {
  private title = inject(Title);
  private meta = inject(Meta);
  private doc = inject(DOCUMENT);

  setPage(pageTitle: string, description: string, keywords = '', indexable = true, path = this.doc.location.pathname) {
    const url = `${SITE.origin}${path.replace(/\/+$/, '') || '/'}`;
    let canonical = this.doc.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = this.doc.createElement('link');
      canonical.rel = 'canonical';
      this.doc.head.appendChild(canonical);
    }
    canonical.href = url;
    if (!indexable) canonical.remove();
    if (indexable) this.meta.updateTag({ property: 'og:url', content: url });
    else this.meta.removeTag('property="og:url"');
    for (const id of ['article-schema', 'product-schema', 'org-schema']) {
      this.doc.getElementById(id)?.remove();
    }
    this.meta.updateTag({ name: 'robots', content: indexable ? 'index, follow' : 'noindex, follow' });
    this.meta.updateTag({ property: 'og:site_name', content: 'S4U · Solution4U' });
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

  setArticle(headline: string, description: string, author: string, datePublished: string, slug: string, visibleHeadline = headline) {
    const path = `/articles/${slug}`;
    this.setPage(headline, description, '', true, path);
    this.meta.updateTag({ property: 'og:type', content: 'article' });

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: visibleHeadline,
      description,
      author: { '@type': 'Person', name: author },
      datePublished,
      url: `${SITE.origin}${path}`,
      mainEntityOfPage: `${SITE.origin}${path}`,
      inLanguage: 'vi',
      publisher: {
        '@type': 'Organization',
        '@id': `${SITE.origin}/#organization`,
        name: 'S4U',
        alternateName: 'Solution4U',
        url: `${SITE.origin}/`,
      },
    };
    this.injectJsonLd('article-schema', schema);
  }

  setOrganizationSchema() {
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${SITE.origin}/#organization`,
      name: 'S4U',
      alternateName: 'Solution4U',
      url: `${SITE.origin}/`,
      description: 'Giải pháp quản lý công việc và tài liệu.',

      contactPoint: {
        '@type': 'ContactPoint',
        email: SITE.email,
        contactType: 'customer support',
      },
    };
    this.injectJsonLd('org-schema', schema);
  }

  setProduct(product: Product, pageTitle: string, description: string) {
    const path = `/products/${product.slug}`;
    this.setPage(pageTitle, description, '', true, path);
    this.injectJsonLd('product-schema', {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: product.name,
      description: product.summary,
      url: `${SITE.origin}${path}`,
      applicationCategory: 'BusinessApplication',
      featureList: product.features,
      inLanguage: 'vi',
      publisher: {
        '@type': 'Organization',
        '@id': `${SITE.origin}/#organization`,
        name: 'S4U',
        alternateName: 'Solution4U',
        url: `${SITE.origin}/`,
      },
    });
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


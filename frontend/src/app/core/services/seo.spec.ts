import { TestBed } from '@angular/core/testing';
import { Meta } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';
import { Seo } from './seo';
import { ProductService } from './product.service';

describe('Route metadata', () => {
  it('clears article metadata and restores indexing on a valid page', () => {
    const seo = TestBed.inject(Seo);
    const meta = TestBed.inject(Meta);
    const doc = TestBed.inject(DOCUMENT);
    seo.setArticle('Draft title', 'Description', 'Nguyễn Thúc Trọng Nhân', '2026-10-25', 'example');
    expect(doc.getElementById('article-schema')).not.toBeNull();
    expect(meta.getTag('property="og:type"')?.content).toBe('article');
    seo.setPage('Missing', 'Missing page', '', false);
    expect(doc.getElementById('article-schema')).toBeNull();
    expect(meta.getTag('name="robots"')?.content).toBe('noindex, follow');
    seo.setPage('LawFirm', 'Product description');
    expect(meta.getTag('name="robots"')?.content).toBe('index, follow');
    expect(meta.getTag('property="og:type"')?.content).toBe('website');
  });
  it('uses the canonical origin and removes stale structured data across navigation', () => {
    const seo = TestBed.inject(Seo);
    const doc = TestBed.inject(DOCUMENT);
    seo.setPage('Home', 'Description', '', true, '/');
    seo.setOrganizationSchema();
    expect(JSON.parse(doc.getElementById('org-schema')!.textContent!).url).toBe('https://solution4u.top/');
    TestBed.inject(ProductService).getBySlug('lawfirm').subscribe(product => {
      seo.setProduct(product!, 'LawFirm – Phần mềm quản lý công ty luật', 'Demo/pilot');
    });
    const productSchema = JSON.parse(doc.getElementById('product-schema')!.textContent!);
    expect(productSchema.url).toBe('https://solution4u.top/products/lawfirm');
    expect(productSchema.offers).toBeUndefined();
    expect(doc.getElementById('org-schema')).toBeNull();
    seo.setArticle('SEO title', 'Description', 'Author', '2026-11-28', 'example', 'Visible headline');
    const article = JSON.parse(doc.getElementById('article-schema')!.textContent!);
    expect(article.headline).toBe('Visible headline');
    expect(article.url).toBe('https://solution4u.top/articles/example');
    expect(doc.getElementById('product-schema')).toBeNull();
    seo.setPage('Missing', 'Missing page', '', false);
    expect(doc.querySelector('link[rel="canonical"]')).toBeNull();
    expect(doc.querySelector('meta[property="og:url"]')).toBeNull();
    expect(doc.getElementById('article-schema')).toBeNull();
    seo.setPage('Contact', 'Demo request', '', true, '/demo/');
    expect(doc.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe('https://solution4u.top/demo');
  });
});

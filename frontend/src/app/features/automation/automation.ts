import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Seo } from '../../core/services/seo';
import { SITE } from '../../core/config/site';
import { automationCopy, Language, ServiceKey } from './automation-copy';

@Component({
  selector: 'app-automation',
  imports: [FormsModule, RouterLink],
  templateUrl: './automation.html',
  styleUrl: './automation.scss'
})
export class Automation implements OnInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private doc = inject(DOCUMENT);
  private seo = inject(Seo);
  readonly language: Language = this.route.snapshot.data['language'] === 'en' ? 'en' : 'vi';
  readonly copy = automationCopy[this.language];
  readonly emailAddress = SITE.email;
  readonly basePath = this.language === 'en' ? '/en/ai-automation' : '/ai-automation';
  private alternateLinks: HTMLLinkElement[] = [];
  fullName = ''; email = ''; company = ''; problem = ''; volume = '';
  interest: ServiceKey = 'unsure';
  acknowledged = false;

  ngOnInit(): void {
    this.doc.documentElement.lang = this.language;
    this.seo.setPage(this.copy.title, this.copy.description);
    for (const [lang, path] of [['vi','/ai-automation'], ['en','/en/ai-automation']]) {
      const link = this.doc.head.querySelector<HTMLLinkElement>(`link[data-automation-hreflang="${lang}"]`) ?? this.doc.createElement('link');
      link.setAttribute('data-automation-hreflang', lang);
      link.rel = 'alternate';
      link.hreflang = lang;
      link.href = SITE.origin + path;
      this.doc.head.appendChild(link);
      this.alternateLinks.push(link);
    }
  }

  ngOnDestroy(): void {
    this.alternateLinks.forEach(link => link.remove());
    this.doc.documentElement.lang = 'vi';
  }

  goTo(section: HTMLElement): void {
    section.focus({ preventScroll: true });
    section.scrollIntoView({ block: 'start', behavior: 'auto' });
  }

  chooseService(key: ServiceKey, section: HTMLElement): void {
    this.interest = key;
    this.goTo(section);
  }

  get serviceName(): string {
    return this.copy.services.find(service => service.key === this.interest)?.title ?? this.copy.choose;
  }

  get ready(): boolean {
    return !!(this.fullName.trim() && this.company.trim() && this.problem.trim() &&
      this.email.trim() && this.acknowledged);
  }

  get mailto(): string {
    const c = this.copy;
    const body = [
      c.requestHeading, '', `${c.name}: ${this.fullName.trim()}`, `${c.email}: ${this.email.trim()}`,
      `${c.company}: ${this.company.trim()}`, `${c.service}: ${this.serviceName}`,
      `${c.problem}: ${this.problem.trim()}`, `${c.volume}: ${this.volume.trim()}`,
      `${c.source}: ${SITE.origin + this.basePath}`
    ].join('\n');
    return `mailto:${SITE.email}?subject=${encodeURIComponent(c.subject + ' - ' + this.serviceName)}&body=${encodeURIComponent(body)}`;
  }
}

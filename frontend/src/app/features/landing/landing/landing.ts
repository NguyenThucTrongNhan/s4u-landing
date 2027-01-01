import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Seo } from '../../../core/services/seo';
import { ArticleService } from '../../../core/services/article.service';
import { AsyncPipe } from '@angular/common';
@Component({selector: 'app-landing', imports: [RouterLink, AsyncPipe], templateUrl: './landing.html', styleUrl: './landing.scss'})
export class Landing implements OnInit {
  readonly articles = inject(ArticleService).getFeatured();
  private seo = inject(Seo);
  ngOnInit() {
    this.seo.setPage('S4U | Giải pháp quản lý công việc và tài liệu', 'LawFirm và Document Platform: cùng doanh nghiệp xác định phạm vi demo và pilot cho công việc thực tế.', '', true, '/');
    this.seo.setOrganizationSchema();
  }
}

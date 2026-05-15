import {Controller, Get, Render, Query, Req, Param, Post, Body, UseGuards } from '@nestjs/common';
import { Request } from 'express';
import { ArticlesService } from './articles/articles.service';
import { ApiExcludeController } from '@nestjs/swagger';
import { PrismaService } from './prisma/prisma.service';
import Session from "supertokens-node/recipe/session";
import { ApiCookieAuth } from '@nestjs/swagger';
import { AuthGuard } from './auth/auth.guard';

@ApiExcludeController()
@Controller()
export class AppController {
  constructor(
    private readonly articlesService: ArticlesService,
    private readonly prisma: PrismaService
  ) {}

  private async getRealSession(req: Request) {
    try {
      const sessionContainer = await Session.getSession(req, (req as any).res, { sessionRequired: false });
      if (sessionContainer) {
        const userId = sessionContainer.getUserId();
        const user = await this.prisma.user.findUnique({ where: { id: userId } });
        return {
          isAuthenticated: true,
          ...user
        };
      }
    } catch (e) {
      
    }
    return { isAuthenticated: false };
  }

  @Get()
  @Render('index')
  async getIndexPage(@Req() req: Request) {
    const session = await this.getRealSession(req);

    const templateArticles = [
        {
          id: 'pre_tag',
          link: '/article-example',
          image: '/images/article-code.jpg',
          title: 'Как отформатировать код в HTML: тег <pre>',
          preview: 'Часто при публикации технических статей возникает необходимость вставить блок...',
          date: '15 сентября 2025',
          dateISO: '2025-09-15',
          channel: {
            name: 'Web Dev для начинающих',
            link: '/channel/webdev',
            avatar: '/images/web-dev-channel-avatar.jpg',
            subscribers: '1.5M подписчиков'
          }
        },
        {
          id: 'health_1',
          link: '/article-health',
          image: '/images/article-health.jpg',
          title: '5 научно доказанных преимуществ утренней зарядки',
          preview: 'Всего 15 минут физической активности утром могут значительно повысить ваш уровень энергии...',
          date: '14 сентября 2025',
          dateISO: '2025-09-14',
          channel: {
            name: 'Здоровье и Долголетие',
            link: '/channel/health',
            avatar: '/images/health-channel-avatar.jpg',
            subscribers: '895K подписчиков'
          }
        },
        {
          id: 'travel_1',
          link: '/article-travel',
          image: '/images/article-travel.jpg',
          title: 'Скрытые жемчужины Альп: куда поехать, чтобы избежать толп',
          preview: 'Если вы ищете уединения и нетронутой природы, эти малоизвестные маршруты и деревушки...',
          date: '13 сентября 2025',
          dateISO: '2025-09-13',
          channel: {
            name: 'Вокруг Света',
            link: '/channel/travel',
            avatar: '/images/travel-channel-avatar.jpg',
            subscribers: '2.3M подписчиков'
          }
        }
      ];

    const dbArticles = await this.articlesService.findAll();

    const allArticles = [...templateArticles, ...dbArticles];

    return {
      title: 'InDzen — Ваша персональная лента',
      keywords: 'новости, статьи, рекомендации, лента, подписки',
      description: 'Персональная лента новостей и статей',
      activePage: 'index',
      session,
      ads: [
        {
          link: 'https://skillbox.ru/go-course',
          image: '/images/ad-banner-2.jpg',
          title: 'Курс Go-разработчик',
          description: 'Освойте один из самых востребованных языков программирования. Трудоустройство гарантировано.',
          icon: '/images/skillbox-icon.jpg',
          advertiser: 'Skillbox'
        },
        {
          link: 'https://latio/sale',
          image: '/images/ad-banner-1.jpg',
          title: 'Скидки до 50% только этой осенью!',
          description: 'Обновите свой гардероб с выгодой. Акция действует до конца месяца.',
          icon: '/images/advertiser-icon-1.jpg',
          advertiser: 'Latio'
        }
      ],
      news: [
        { link: '#', title: 'Курс биткоина снова обновил максимум' },
        { link: '#', title: 'Учёные открыли новую планету в зоне обитаемости' }
      ],
      articles: allArticles
    };
  }

  @Get('article-example')
  @Render('article-example')
  async getArticleExample(@Req() req: Request) {
  const session = await this.getRealSession(req);

  return {
    title: 'Пример статьи с кодом и цитатой | InDzen',
    metaDescription: 'Как отформатировать код в HTML: тег <pre>',
    activePage: 'article',
    pageScript: 'comments.js',
    session,
    channel: {
      name: 'Web Dev для начинающих',
      avatar: '/images/web-dev-channel-avatar.jpg',
      subscribers: '450K'
    },
    articleId: 'article_pre_tag',
    articleTitle: 'Как отформатировать код в HTML: тег <pre>',
    date: '15 сентября 2025',
    dateISO: '2025-09-15',
    image: '/images/article-code.jpg',
    likes: 255,
    comments: 42,
    content: `
      <p class="article__text">Часто при публикации технических статей возникает необходимость вставить блок кода, сохранив все отступы и переносы строк. Для этого в HTML существует замечательный тег <code>&lt;pre&gt;</code>.</p>

      <h2 class="article__subtitle">Пример кода на Python</h2>
      <p class="article__text">Вот как выглядит код, обёрнутый в тег <code>&lt;pre&gt;</code> и <code>&lt;code&gt;</code>:</p>

      <pre class="code-block"><code class="code-block__content language-python">
# Это программа-приветствие
def main():
    print("Hello World!")

if __name__ == "__main__":
    main()
      </code></pre>

      <section class="html-tags-comparison">
        <h2 class="html-tags-comparison__title">Сравнение HTML-тегов</h2>
        <div class="table-container">
          <table class="tags-table">
            <thead class="tags-table__head">
              <tr class="tags-table__row tags-table__row--header">
                <th class="tags-table__header">Тег</th>
                <th class="tags-table__header">Назначение</th>
                <th class="tags-table__header">Семантический</th>
                <th class="tags-table__header">Блочный/Строчный</th>
              </tr>
            </thead>
            <tbody class="tags-table__body">
              <tr class="tags-table__row tags-table__row--even">
                <td class="tags-table__cell"><code>&lt;article&gt;</code></td>
                <td class="tags-table__cell">Независимый самодостаточный контент</td>
                <td class="tags-table__cell">Да</td>
                <td class="tags-table__cell">Блочный</td>
              </tr>
              <tr class="tags-table__row tags-table__row--odd">
                <td class="tags-table__cell"><code>&lt;div&gt;</code></td>
                <td class="tags-table__cell">Универсальный контейнер</td>
                <td class="tags-table__cell">Нет</td>
                <td class="tags-table__cell">Блочный</td>
              </tr>
              <tr class="tags-table__row tags-table__row--even">
                <td class="tags-table__cell"><code>&lt;strong&gt;</code></td>
                <td class="tags-table__cell">Важный текст</td>
                <td class="tags-table__cell">Да</td>
                <td class="tags-table__cell">Строчный</td>
              </tr>
              <tr class="tags-table__row tags-table__row--odd">
                <td class="tags-table__cell"><code>&lt;b&gt;</code></td>
                <td class="tags-table__cell">Жирное начертание</td>
                <td class="tags-table__cell">Нет</td>
                <td class="tags-table__cell">Строчный</td>
              </tr>
              <tr class="tags-table__row tags-table__row--even">
                <td class="tags-table__cell"><code>&lt;nav&gt;</code></td>
                <td class="tags-table__cell">Навигация по сайту</td>
                <td class="tags-table__cell">Да</td>
                <td class="tags-table__cell">Блочный</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <h2 class="article__subtitle">Мнение экспертов</h2>
      <p class="article__text">Важность семантической разметки кода нельзя переоценить. Как сказал один известный программист:</p>

      <blockquote class="quote">
        <p class="quote__text">Программы должны быть написаны так, чтобы их могли читать люди, и лишь иногда — чтобы их могли выполнять машины.</p>
        <cite class="quote__author">Абрахам Суфьян, "Искусство чистого кода"</cite>
      </blockquote>

      <p class="article__text">Использование тегов <code>&lt;pre&gt;</code> и <code>&lt;code&gt;</code> — это как раз тот случай, когда вы заботитесь о читателях, а не только о браузере.</p>

      <p class="article__text">Это всего лишь <del class="text-deleted">плохой</del> <ins class="text-inserted">наглядный</ins> пример того, как можно использовать теги <code>&lt;del&gt;</code> и <code>&lt;ins&gt;</code> для правок.</p>
    `
  };
}

  @Get('article-user-view')
  @Render('article-user-view')
  async getArticleUserView(@Req() req: Request) {
    const session = await this.getRealSession(req);

    return {
      title: 'Просмотр статьи | InDzen',
      description: 'Просмотр пользовательской статьи',
      activePage: 'article',
      pageScript: 'article-view.js',
      session
    };
  }

  @Get('create-article')
  @ApiCookieAuth()
  @UseGuards(AuthGuard)
  @Render('create-article')
  async getCreateArticle(@Req() req: Request) {
    const session = await this.getRealSession(req);

    return {
      title: 'Создать статью | InDzen',
      description: 'Создание новой статьи',
      activePage: 'create-article',
      useQuill: true,
      pageScript: 'article-editor.js',
      session
    };
  }

  @Get('saved-articles')
  @ApiCookieAuth()
  @UseGuards(AuthGuard)
  @Render('saved-articles')
  async getSavedArticles(@Req() req: Request) {
    const session = await this.getRealSession(req);

    return {
      title: 'Сохранённые статьи | InDzen',
      description: 'Сохранённые статьи пользователя',
      activePage: 'saved-articles',
      session,
      hasSavedArticles: false,
      savedCount: 0
    };
  }

  @Get('subscriptions')
  @ApiCookieAuth()
  @UseGuards(AuthGuard)
  @Render('subscriptions')
  async getSubscriptions(@Req() req: Request) {
    const session = await this.getRealSession(req);

    return {
      title: 'Мои подписки | InDzen',
      description: 'Управление подписками',
      activePage: 'subscriptions',
      session,
      hasSubscriptions: false,
      subscriptionsCount: 0
    };
  }

  @Get('article/:id')
  @Render('article-user-view')
  async getUserArticlePage(@Param('id') id: string) {
    const article = await this.articlesService.findOne(id);

    if (!article) {
      return { title: 'Статья не найдена' };
    }

    return { 
      article, 
      mockUserId: "cl_user_id_123" 
    };
  }
}

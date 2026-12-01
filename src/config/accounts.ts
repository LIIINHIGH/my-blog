/**
 * 首页社媒账号数据。
 *
 * 这里只展示已经核验过的真实主页；作品链接拿到后再加入 slots，
 * 避免用搜索页、平台首页或演示视频冒充真实内容。
 */
import type { WorkItem } from '../types/works';

export interface AccountSlot {
  work: WorkItem | null;
  hint?: string;
}

export interface SocialAccount {
  key: string;
  platform: 'bilibili' | 'douyin' | 'youtube';
  displayName: string;
  /** 静态快照；由站长提供或来自平台公开读数。 */
  stats?: { likes: string; followers: string; views?: string; verifiedAt: string; source?: string };
  /** 已核验的账号主页 */
  url: string;
  /** 远程头像直链；public/socials 中的同名本地头像优先 */
  avatarUrl?: string;
  /** 头像加载失败时的品牌渐变兜底 */
  gradient: string;
  note: string;
  slots: AccountSlot[];
}

/** 只展示身份与主页入口的轻量账号，供「更多账号」卡片持续扩展。 */
export type CompactAccount = Omit<SocialAccount, 'note' | 'slots'> & {
  note?: string;
};

export const ACCOUNTS: SocialAccount[] = [
  {
    key: 'bilibili-jiji',
    platform: 'bilibili',
    displayName: '吉吉国民道理',
    stats: { likes: '241.8万', followers: '14.5万', verifiedAt: '2026-10-30', source: '站长提供' },
    url: 'https://space.bilibili.com/75797102',
    avatarUrl: 'https://i2.hdslb.com/bfs/face/c5bf4cce14406e09a362e3546d13e47cd78dc455.jpg',
    gradient: 'linear-gradient(135deg, #d8d8d8, #666666)',
    note: 'B 站 · 精选作品',
    slots: [
      {
        work: {
          key: 'bili-jiji-bv1gbuaysen2',
          title: '古神语挑战，你能通过吗',
          kind: 'video',
          year: 2024,
          duration: '1:05',
          platform: 'bilibili',
          video: 'https://www.bilibili.com/video/BV1gBUAYsEn2',
          cover: '/works/bili-jiji-bv1gbuaysen2-cover.jpg',
        },
      },
      {
        work: {
          key: 'bili-jiji-bv1uhrsyfehi',
          title: '♿️社交的手腕♿️',
          kind: 'video',
          year: 2025,
          duration: '0:36',
          platform: 'bilibili',
          video: 'https://www.bilibili.com/video/BV1UHrsYFEHi',
          cover: '/works/bili-jiji-bv1uhrsyfehi-cover.jpg',
        },
      },
      {
        work: {
          key: 'bili-jiji-bv1b4fsyyexm',
          title: '父亲啊，这是你所追求的正义吗——2025道理寄单品',
          kind: 'video',
          year: 2025,
          duration: '3:32',
          platform: 'bilibili',
          video: 'https://www.bilibili.com/video/BV1b4fSYyExm',
          cover: '/works/bili-jiji-bv1b4fsyyexm-cover.jpg',
        },
      },
      {
        work: {
          key: 'bili-jiji-bv1s8uzbzelv',
          title: '妻子疯狂打赏是婚姻危险的信号',
          kind: 'video',
          year: 2025,
          duration: '2:29',
          platform: 'bilibili',
          video: 'https://www.bilibili.com/video/BV1s8UZBZELv',
          cover: 'https://i0.hdslb.com/bfs/archive/1a2d754b1f2215a682fba7e1fbc9ecc8b9b424e9.jpg',
        },
      },
      {
        work: {
          key: 'bili-jiji-bv1truqb7ege',
          title: '老爷爷，往日种种你可当真不记得',
          kind: 'video',
          year: 2025,
          duration: '0:51',
          platform: 'bilibili',
          video: 'https://www.bilibili.com/video/BV1TRUQB7EGE',
          cover: 'https://i2.hdslb.com/bfs/archive/918f62a1f4d4a8c34e05617f8a7cc51e00c286a7.jpg',
        },
      },
    ],
  },
  {
    key: 'douyin-miaojiang-aigc',
    platform: 'douyin',
    displayName: '喵酱AIGC',
    stats: { likes: '40.1万', followers: '1.1万', verifiedAt: '2026-10-30', source: '站长提供' },
    url: 'https://www.douyin.com/user/MS4wLjABAAAA8VSCW9YRF7U_5LDXw-izfYWcO21uxaC4Aiad25xj8rmIeYH4zABeCMTSUeCvc2Lt?from_tab_name=main',
    avatarUrl: 'https://p3-pc.douyinpic.com/img/aweme-avatar/tos-cn-avt-0015_96ca252a181238f85ec87225280b0d33~c5_300x300.jpeg?from=2956013662',
    gradient: 'linear-gradient(135deg, #d8d8d8, #666666)',
    note: '抖音 · 最新 5 条作品',
    slots: [
      {
        work: {
          key: 'douyin-miao-7639251881801370934',
          title: '所以你是狼还是……？',
          kind: 'video',
          year: 2026,
          platform: 'douyin',
          vertical: true,
          video: 'https://www.douyin.com/video/7639251881801370934',
          cover: 'https://p3-pc-sign.douyinpic.com/tos-cn-i-dy/fbd9b2a75911454f85cae14f1594ef1c~tplv-dy-cropcenter:323:430.jpeg?biz_tag=pcweb_cover&from=327834062&lk3s=138a59ce&s=PackSourceEnum_PUBLISH&sc=cover&se=true&sh=323_430&x-expires=2107753200&x-signature=FmLmwn3Zc6ZYyGrG3bk54ScI1wM%3D',
        },
      },
      {
        work: {
          key: 'douyin-miao-7636295814305860870',
          title: '我有勇气我都不怕',
          kind: 'video',
          year: 2026,
          platform: 'douyin',
          vertical: true,
          video: 'https://www.douyin.com/video/7636295814305860870',
          cover: 'https://p3-pc-sign.douyinpic.com/tos-cn-i-dy/27784767b15b41dab51bd0d47db8d140~tplv-dy-cropcenter:323:430.jpeg?biz_tag=pcweb_cover&from=327834062&lk3s=138a59ce&s=PackSourceEnum_PUBLISH&sc=cover&se=true&sh=323_430&x-expires=2107753200&x-signature=VyO457pqIR%2F7QpOUxxoAtvGs8lU%3D',
        },
      },
      {
        work: {
          key: 'douyin-miao-7622221633654230314',
          title: '《三角洲不是个好东西》',
          kind: 'video',
          year: 2026,
          platform: 'douyin',
          vertical: true,
          video: 'https://www.douyin.com/video/7622221633654230314',
          cover: 'https://p3-pc-sign.douyinpic.com/tos-cn-i-dy/d21c135cf80740fa9965186028fde3a7~tplv-dy-cropcenter:323:430.jpeg?biz_tag=pcweb_cover&from=327834062&lk3s=138a59ce&s=PackSourceEnum_PUBLISH&sc=cover&se=true&sh=323_430&x-expires=2107753200&x-signature=C5kiZeztWXYFh2GSuHc9eEn3sPg%3D',
        },
      },
      {
        work: {
          key: 'douyin-miao-7619323705226775808',
          title: '吃了牛角真的能进化吗',
          kind: 'video',
          year: 2026,
          platform: 'douyin',
          vertical: true,
          video: 'https://www.douyin.com/video/7619323705226775808',
          cover: 'https://p3-pc-sign.douyinpic.com/tos-cn-i-dy/7c5b5a0c7040449a9f4ffeb9c1a289d0~tplv-dy-cropcenter:323:430.jpeg?biz_tag=pcweb_cover&from=327834062&lk3s=138a59ce&s=PackSourceEnum_PUBLISH&sc=cover&se=true&sh=323_430&x-expires=2107753200&x-signature=S9ZZj4WZhcH%2BmlfXhj7ByGcHdwg%3D',
        },
      },
      {
        work: {
          key: 'douyin-miao-7619168163443264783',
          title: '威虫也会变成威龙',
          kind: 'video',
          year: 2026,
          platform: 'douyin',
          vertical: true,
          video: 'https://www.douyin.com/video/7619168163443264783',
          cover: 'https://p3-pc-sign.douyinpic.com/tos-cn-i-dy/39884dd85ee64da88e4800da1eed94c9~tplv-dy-cropcenter:323:430.jpeg?biz_tag=pcweb_cover&from=327834062&lk3s=138a59ce&s=PackSourceEnum_PUBLISH&sc=cover&se=true&sh=323_430&x-expires=2107753200&x-signature=eSlFfNwxmnoxIZXYDJI8ybf328Q%3D',
        },
      },
    ],
  },
  {
    key: 'douyin-hafuke',
    platform: 'douyin',
    displayName: '哈夫克小虫',
    stats: { likes: '1.9万', followers: '0.16万', verifiedAt: '2026-10-30', source: '站长提供' },
    url: 'https://www.douyin.com/user/MS4wLjABAAAAAub6oc-M-kB4n-ThPeCT6qXFbAPwZtFDTOCAfrssvLvKyHCknXrVzk3yqxpLpi-I?from_tab_name=main',
    avatarUrl: 'https://p3-pc.douyinpic.com/img/aweme-avatar/tos-cn-avt-0015_7b7018e38a3f26cc97b17ec4374defe7~c5_300x300.jpeg?from=2956013662',
    gradient: 'linear-gradient(135deg, #d8d8d8, #666666)',
    note: '抖音 · 最新 5 条作品',
    slots: [
      {
        work: {
          key: 'douyin-hafuke-7581669467197902095',
          title: '第六集 · 他是我们这最没天赋的人',
          kind: 'video',
          year: 2025,
          platform: 'douyin',
          vertical: true,
          video: 'https://www.douyin.com/video/7581669467197902095',
          cover: 'https://p3-pc-sign.douyinpic.com/tos-cn-i-dy/2fd2c42d3a324cfab161ed3f77e1145f~tplv-dy-cropcenter:323:430.jpeg?biz_tag=pcweb_cover&from=327834062&lk3s=138a59ce&s=PackSourceEnum_PUBLISH&sc=cover&se=true&sh=323_430&x-expires=2107753200&x-signature=30yox82A0YJWU%2BG82mRcYw3ZLuY%3D',
        },
      },
      {
        work: {
          key: 'douyin-hafuke-7575102534541430035',
          title: '第五集 · 金蛋沙鹰加信条和十年老兵更配',
          kind: 'video',
          year: 2025,
          platform: 'douyin',
          vertical: true,
          video: 'https://www.douyin.com/video/7575102534541430035',
          cover: 'https://p3-pc-sign.douyinpic.com/tos-cn-i-dy/d396674610b847d4930ba62a383fff7a~tplv-dy-cropcenter:323:430.jpeg?biz_tag=pcweb_cover&from=327834062&lk3s=138a59ce&s=PackSourceEnum_PUBLISH&sc=cover&se=true&sh=323_430&x-expires=2107753200&x-signature=tCmIkPPj7w0YursSA0Qe0yENFZk%3D',
        },
      },
      {
        work: {
          key: 'douyin-hafuke-7568175747186167046',
          title: '第四集 · 我真的不是鼠鼠哟',
          kind: 'video',
          year: 2025,
          platform: 'douyin',
          vertical: true,
          video: 'https://www.douyin.com/video/7568175747186167046',
          cover: 'https://p3-pc-sign.douyinpic.com/tos-cn-i-dy/05e2d0d861914fff9c42a7618a1520c5~tplv-dy-cropcenter:323:430.jpeg?biz_tag=pcweb_cover&from=327834062&lk3s=138a59ce&s=PackSourceEnum_PUBLISH&sc=cover&se=true&sh=323_430&x-expires=2107753200&x-signature=2WKWPs8G4qU1xxWPvBG9I8NJq9M%3D',
        },
      },
      {
        work: {
          key: 'douyin-hafuke-7564743945561902388',
          title: '第三集 · 我的头可不是面团捏的',
          kind: 'video',
          year: 2025,
          platform: 'douyin',
          vertical: true,
          video: 'https://www.douyin.com/video/7564743945561902388',
          cover: 'https://p3-pc-sign.douyinpic.com/tos-cn-i-dy/d2d1fa6db62f4657a875a5ddad8a8c00~tplv-dy-cropcenter:323:430.jpeg?biz_tag=pcweb_cover&from=327834062&lk3s=138a59ce&s=PackSourceEnum_PUBLISH&sc=cover&se=true&sh=323_430&x-expires=2107753200&x-signature=rreC9mC2Lc9spjWkpRNhrh4Ep%2FQ%3D',
        },
      },
      {
        work: {
          key: 'douyin-hafuke-7561487200760778047',
          title: '第二集 · 太阳照常升起',
          kind: 'video',
          year: 2025,
          platform: 'douyin',
          vertical: true,
          video: 'https://www.douyin.com/video/7561487200760778047',
          cover: 'https://p3-pc-sign.douyinpic.com/tos-cn-i-dy/20672ff703e14966b8b1b490e0670cdc~tplv-dy-cropcenter:323:430.jpeg?biz_tag=pcweb_cover&from=327834062&lk3s=138a59ce&s=PackSourceEnum_PUBLISH&sc=cover&se=true&sh=323_430&x-expires=2107753200&x-signature=hcnvbxJ6OL0ZSorDMkkbzhjRwL0%3D',
        },
      },
    ],
  },
  {
    key: 'douyin-purple-spike',
    platform: 'douyin',
    displayName: '紫色尖刺（啵啵骇灾）',
    stats: { likes: '2.5万', followers: '0.16万', verifiedAt: '2026-10-30', source: '站长提供' },
    url: 'https://www.douyin.com/user/MS4wLjABAAAADgypZga7T0romHaN1uNHxo-3Isd9lgt9elJsUGZE0tQ?from_tab_name=main',
    avatarUrl: 'https://p3-pc.douyinpic.com/aweme/1080x1080/aweme-avatar/tos-cn-i-0813c000-ce_oADEDTW3I48BQ96FUorDfJs7e9AFAAEgAifUQk.jpeg?from=2956013662',
    gradient: 'linear-gradient(135deg, #d8d8d8, #666666)',
    note: '抖音 · 最新 5 条作品',
    slots: [
      {
        work: {
          key: 'douyin-purple-7690918912829001002',
          title: '向全体啵啵宣战，该你们站队了。',
          kind: 'video',
          year: 2026,
          duration: '0:30',
          platform: 'douyin',
          vertical: true,
          video: 'https://www.douyin.com/video/7690918912829001002',
          cover: 'https://p3-pc-sign.douyinpic.com/tos-cn-i-dy/9d13e21ce66446a185e8b9d54c9ec8fd~tplv-dy-cropcenter:323:430.jpeg?lk3s=138a59ce&x-expires=2107756800&x-signature=UO5fBR13SeLPVNIPSIUE5W3Pqto%3D&from=327834062&s=PackSourceEnum_PUBLISH&se=true&sh=323_430&sc=cover&biz_tag=pcweb_cover',
        },
      },
      {
        work: {
          key: 'douyin-purple-7688731390933863723',
          title: '啵啵家族，太让我失望了！我会通过自己的方式证明自己！',
          kind: 'video',
          year: 2026,
          duration: '1:04',
          platform: 'douyin',
          vertical: true,
          video: 'https://www.douyin.com/video/7688731390933863723',
          cover: 'https://p3-pc-sign.douyinpic.com/tos-cn-i-dy/08b52f1c518c4eb1a2d16d847eede757~tplv-dy-cropcenter:323:430.jpeg?lk3s=138a59ce&x-expires=2107756800&x-signature=MdGKBdCJ9d9cmT8jluQf%2FFo3Ztg%3D&from=327834062&s=PackSourceEnum_PUBLISH&se=true&sh=323_430&sc=cover&biz_tag=pcweb_cover',
        },
      },
      {
        work: {
          key: 'douyin-purple-7687967546405883155',
          title: '老祖！请你正面回应！',
          kind: 'video',
          year: 2026,
          duration: '0:44',
          platform: 'douyin',
          vertical: true,
          video: 'https://www.douyin.com/video/7687967546405883155',
          cover: 'https://p3-pc-sign.douyinpic.com/tos-cn-i-dy/52d99ea04d214283a4774594826ea989~tplv-dy-cropcenter:323:430.jpeg?lk3s=138a59ce&x-expires=2107756800&x-signature=1RfbEuBDcVy6BB5zEhKxv9xkzxI%3D&from=327834062&s=PackSourceEnum_PUBLISH&se=true&sh=323_430&sc=cover&biz_tag=pcweb_cover',
        },
      },
      {
        work: {
          key: 'douyin-purple-7687600334880918830',
          title: '超长长长长长浦西蛋挞二番战！',
          kind: 'video',
          year: 2026,
          duration: '0:32',
          platform: 'douyin',
          vertical: true,
          video: 'https://www.douyin.com/video/7687600334880918830',
          cover: 'https://p3-pc-sign.douyinpic.com/tos-cn-i-dy/19c4be410b634bcd81600f2d1adb2aad~tplv-dy-cropcenter:323:430.jpeg?lk3s=138a59ce&x-expires=2107756800&x-signature=wf%2F4gJp%2B2qA7eimcL9AHOvnxWIs%3D&from=327834062&s=PackSourceEnum_PUBLISH&se=true&sh=323_430&sc=cover&biz_tag=pcweb_cover',
        },
      },
      {
        work: {
          key: 'douyin-purple-7687104747437968650',
          title: '锐评超长长长蛋挞。',
          kind: 'video',
          year: 2026,
          duration: '0:29',
          platform: 'douyin',
          vertical: true,
          video: 'https://www.douyin.com/video/7687104747437968650',
          cover: 'https://p3-pc-sign.douyinpic.com/tos-cn-i-dy/3901a85cbec14bd89df57e6a7fe1506f~tplv-dy-cropcenter:323:430.jpeg?lk3s=138a59ce&x-expires=2107756800&x-signature=%2BJYeHcdu0J900uLuTSeXwnfo1F4%3D&from=327834062&s=PackSourceEnum_PUBLISH&se=true&sh=323_430&sc=cover&biz_tag=pcweb_cover',
        },
      },
    ],
  },
  {
    key: 'douyin-stinky-mouse',
    platform: 'douyin',
    displayName: '臭鼠鼠🐭(三角篓子)',
    url: 'https://www.douyin.com/user/MS4wLjABAAAAsBSq_DWq-0EWsZF5a-sDouyvDuTMOZONtMYqr4JrPV7qYbHf5zNAjLFH8h-l7EJK?from_tab_name=main',
    avatarUrl: 'https://p3-pc.douyinpic.com/img/aweme-avatar/tos-cn-i-0813c000-ce_o432wOBAAI0AiBRqvefEetNYR5Xul8AwAiEavE~c5_300x300.jpeg?from=2956013662',
    gradient: 'linear-gradient(135deg, #d8d8d8, #666666)',
    note: '抖音 · 最新 5 条作品',
    slots: [
      {
        work: {
          key: 'douyin-mouse-7538241819160956201',
          title: '密码的三角洲，什么时候修闪退的 bug',
          kind: 'video',
          year: 2025,
          platform: 'douyin',
          vertical: true,
          video: 'https://www.douyin.com/video/7538241819160956201',
          cover: 'https://p3-pc-sign.douyinpic.com/tos-cn-i-0813/oAIjvnTIQw9iC304PNlBJAa4iAWAd0AYBEpAA~tplv-dy-cropcenter:323:430.jpeg?biz_tag=pcweb_cover&from=327834062&lk3s=138a59ce&s=PackSourceEnum_PUBLISH&sc=cover&se=true&sh=323_430&x-expires=2107771200&x-signature=0SHsOsv8Zi6ZvkNVEXo36SR6c4g%3D',
        },
      },
      {
        work: {
          key: 'douyin-mouse-7535377920224349459',
          title: '潮汐监狱的三座大山',
          kind: 'video',
          year: 2025,
          platform: 'douyin',
          vertical: true,
          video: 'https://www.douyin.com/video/7535377920224349459',
          cover: 'https://p3-pc-sign.douyinpic.com/tos-cn-i-0813/owEXfADkZCCAkF9qouCLpANAgEETCeuIAA7wEz~tplv-dy-cropcenter:323:430.jpeg?biz_tag=pcweb_cover&from=327834062&lk3s=138a59ce&s=PackSourceEnum_PUBLISH&sc=cover&se=true&sh=323_430&x-expires=2107771200&x-signature=H7zTD8tbh%2B%2F9sRBvPSJXCzIx6VU%3D',
        },
      },
      {
        work: {
          key: 'douyin-mouse-7534364660112477479',
          title: '破产了，只能回航天堵桥了',
          kind: 'video',
          year: 2025,
          platform: 'douyin',
          vertical: true,
          video: 'https://www.douyin.com/video/7534364660112477479',
          cover: 'https://p3-pc-sign.douyinpic.com/tos-cn-i-0813c001/oUzAIhEHAFu7AQ8XRAgIMJLfBxBeaue4EKAMGA~tplv-dy-cropcenter:323:430.jpeg?biz_tag=pcweb_cover&from=327834062&lk3s=138a59ce&s=PackSourceEnum_PUBLISH&sc=cover&se=true&sh=323_430&x-expires=2107771200&x-signature=V6YaXVLOkdOTRbQ5mAbWzPepCps%3D',
        },
      },
      {
        work: {
          key: 'douyin-mouse-7534008866083130678',
          title: '我的堵桥，是堂吉诃德式的堵桥！',
          kind: 'video',
          year: 2025,
          platform: 'douyin',
          vertical: true,
          video: 'https://www.douyin.com/video/7534008866083130678',
          cover: 'https://p3-pc-sign.douyinpic.com/tos-cn-i-0813/oUREIceBAGIfbAAAWWIEeLkypBaHPQHW7FHKlA~tplv-dy-cropcenter:323:430.jpeg?biz_tag=pcweb_cover&from=327834062&lk3s=138a59ce&s=PackSourceEnum_PUBLISH&sc=cover&se=true&sh=323_430&x-expires=2107771200&x-signature=1eX6T1G1hwMJJV%2FKlbUEHX6lnpg%3D',
        },
      },
      {
        work: {
          key: 'douyin-mouse-7533877795115470121',
          title: '闭嘴！我正在玩乌鲁鲁！',
          kind: 'video',
          year: 2025,
          platform: 'douyin',
          vertical: true,
          video: 'https://www.douyin.com/video/7533877795115470121',
          cover: 'https://p3-pc-sign.douyinpic.com/tos-cn-i-0813/oADbrDj3QANYRFAAqAbEeDYAGIE9gAFOobCo0f~tplv-dy-cropcenter:323:430.jpeg?biz_tag=pcweb_cover&from=327834062&lk3s=138a59ce&s=PackSourceEnum_PUBLISH&sc=cover&se=true&sh=323_430&x-expires=2107771200&x-signature=LVLALVeR%2FSKsNDUJfP7ZokS8umk%3D',
        },
      },
    ],
  },
];

export const MORE_ACCOUNTS: CompactAccount[] = [
  {
    key: 'bilibili-gugugubu',
    platform: 'bilibili',
    displayName: '咕咕咕布',
    stats: { likes: '6.0万', followers: '1,542', views: '216万', verifiedAt: '2026-10-30', source: '站长提供' },
    url: 'https://space.bilibili.com/12063697',
    avatarUrl: 'https://i1.hdslb.com/bfs/face/36b820d393825750716df165f4f23f6d23b1bc46.jpg',
    gradient: 'linear-gradient(135deg, #d8d8d8, #666666)',
  },
  {
    key: 'bilibili-jidao-archive',
    platform: 'bilibili',
    displayName: '说的福利',
    stats: { likes: '5.5万', followers: '3,634', views: '75.5万', verifiedAt: '2026-10-30', source: '站长提供' },
    url: 'https://space.bilibili.com/3493292949899933',
    avatarUrl: 'https://i2.hdslb.com/bfs/face/604dcbd1d3c235cba32376f4e864740803a90449.jpg',
    gradient: 'linear-gradient(135deg, #d8d8d8, #666666)',
    note: '吉道本人补档号',
  },
];

/** 账号卡片兜底渐变的稳定序号。 */
export const accountVariant = (key: string): number => {
  let sum = 0;
  for (let i = 0; i < key.length; i++) sum += key.charCodeAt(i);
  return sum % 4;
};

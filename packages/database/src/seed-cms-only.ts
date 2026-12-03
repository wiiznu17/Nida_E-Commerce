import 'dotenv/config';
import { PrismaClient, BannerPlacement } from './generated/prisma/index.js';
import { seedStoreSettings } from './seeds/common/seed-settings.js';

const prisma = new PrismaClient();

export const CMS_BANNERS_DATA = [
  // 1. Hero Carousel Banners (3 rich editorial slides)
  {
    placement: BannerPlacement.HERO_HOME,
    title: 'MODERN HERITAGE\nTIMELESS SILK & TAILORING',
    titleTh: 'มรดกแห่งความสง่างาม\nนิยามใหม่ของผ้าไหมไทย',
    titleEn: 'MODERN HERITAGE\nTIMELESS SILK & TAILORING',
    subtitle:
      'Autumn/Winter 2026 collection celebrates understated luxury through fine natural fibers and contemporary cuts.',
    subtitleTh:
      'คอลเลกชันฤดูใบไม้ร่วง/ฤดูหนาว 2026 ถ่ายทอดความประณีตผ่านเส้นใยธรรมชาติและแพทเทิร์นร่วมสมัย',
    subtitleEn:
      'Autumn/Winter 2026 collection celebrates understated luxury through fine natural fibers and contemporary cuts.',
    tagTh: 'คอลเลกชันใหม่ล่าสุด',
    tagEn: 'NEW AUTUMN / WINTER 2026',
    imageDesktopUrl:
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=2560&q=85',
    imageMobileUrl:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1080&q=85',
    ctaPrimaryTextTh: 'เลือกชมคอลเลกชันสตรี',
    ctaPrimaryTextEn: 'EXPLORE WOMEN',
    ctaPrimaryLink: '/collections/women',
    ctaSecondaryTextTh: 'เลือกชมคอลเลกชันบุรุษ',
    ctaSecondaryTextEn: 'EXPLORE MEN',
    ctaSecondaryLink: '/collections/men',
    sortOrder: 0,
    isActive: true,
  },
  {
    placement: BannerPlacement.HERO_HOME,
    title: 'THE ARTISANAL EDIT\nEFFORTLESS ELEGANCE',
    titleTh: 'เสน่ห์แห่งเส้นด้ายธรรมชาติ\nผสานดีไซน์มินิมอล',
    titleEn: 'THE ARTISANAL EDIT\nEFFORTLESS ELEGANCE',
    subtitle:
      'Indulge in premium cashmere and fine linen silhouettes designed for effortless day-to-evening transitions.',
    subtitleTh:
      'สัมผัสความอบอุ่นและความนุ่มนวลจากแคชเมียร์และลินินเกรดพรีเมียม ออกแบบเพื่อทุกโอกาสสำคัญ',
    subtitleEn:
      'Indulge in premium cashmere and fine linen silhouettes designed for effortless day-to-evening transitions.',
    tagTh: 'แคชเมียร์ & นิตแวร์',
    tagEn: 'CASHMERE & KNITWEAR',
    imageDesktopUrl:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=2560&q=85',
    imageMobileUrl:
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1080&q=85',
    ctaPrimaryTextTh: 'ช้อปสเวตเตอร์ & นิตแวร์',
    ctaPrimaryTextEn: 'SHOP KNITWEAR',
    ctaPrimaryLink: '/collections/women',
    ctaSecondaryTextTh: 'ดูสินค้าทั้งหมด',
    ctaSecondaryTextEn: 'DISCOVER ALL',
    ctaSecondaryLink: '/collections',
    sortOrder: 1,
    isActive: true,
  },
  {
    placement: BannerPlacement.HERO_HOME,
    title: 'CONTEMPORARY TAILORING\nSHARP LINES & LUXE WOOL',
    titleTh: 'สูทและเบลเซอร์ร่วมสมัย\nโครงสร้างประณีตระดับงานเทเลอร์',
    titleEn: 'CONTEMPORARY TAILORING\nSHARP LINES & LUXE WOOL',
    subtitle:
      'Sharp architectural silhouettes and structured luxury wool jackets engineered for modern sophistication.',
    subtitleTh:
      'การตัดเย็บบรรจงตามแบบฉบับช่างฝีมือชั้นสูง มอบความมั่นใจและรูปทรงภูมิฐานในทุกก้าว',
    subtitleEn:
      'Sharp architectural silhouettes and structured luxury wool jackets engineered for modern sophistication.',
    tagTh: 'งานเทเลอร์สั่งตัด',
    tagEn: 'SARTORIAL TAILORING',
    imageDesktopUrl:
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=2560&q=85',
    imageMobileUrl:
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1080&q=85',
    ctaPrimaryTextTh: 'ช้อปเบลเซอร์ & โอเวอร์โค้ต',
    ctaPrimaryTextEn: 'SHOP TAILORING',
    ctaPrimaryLink: '/collections/men',
    ctaSecondaryTextTh: null,
    ctaSecondaryTextEn: null,
    ctaSecondaryLink: null,
    sortOrder: 2,
    isActive: true,
  },

  // 2. Seasonal Spotlight (2 Bento Cards)
  {
    placement: BannerPlacement.SEASONAL_SPOTLIGHT,
    title: "THE WOMEN'S ATELIER",
    titleTh: 'คอลเลกชันสตรีร่วมสมัย',
    titleEn: "THE WOMEN'S ATELIER",
    subtitle:
      'Fluid draping meets modern Thai silk silhouettes tailored for distinctive presence.',
    subtitleTh:
      'ความพลิ้วไหวของผ้าไหมไทยและซิลูเอทสมัยใหม่ สรรสร้างเพื่อผู้หญิงที่มีสไตล์โดดเด่น',
    subtitleEn:
      'Fluid draping meets modern Thai silk silhouettes tailored for distinctive presence.',
    tagTh: 'ไฮไลต์คอลเลกชัน',
    tagEn: 'FEATURED STORY',
    imageDesktopUrl:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85',
    imageMobileUrl: null,
    ctaPrimaryTextTh: 'ค้นพบคอลเลกชันสตรี',
    ctaPrimaryTextEn: 'DISCOVER WOMEN',
    ctaPrimaryLink: '/collections/women',
    ctaSecondaryTextTh: null,
    ctaSecondaryTextEn: null,
    ctaSecondaryLink: null,
    sortOrder: 0,
    isActive: true,
  },
  {
    placement: BannerPlacement.SEASONAL_SPOTLIGHT,
    title: "REFINED MEN'S TAILORING",
    titleTh: 'งานเทเลอร์บุรุษระดับไอคอนิก',
    titleEn: "REFINED MEN'S TAILORING",
    subtitle:
      'Structured wool blazers and artisan coats engineered for understated masculine poise.',
    subtitleTh:
      'โครงสร้างเบลเซอร์ประณีตและเนื้อผ้าคัดสรรพิเศษ สะท้อนรสนิยมอันสุขุมและเหนือกาลเวลา',
    subtitleEn:
      'Structured wool blazers and artisan coats engineered for understated masculine poise.',
    tagTh: 'คลาสสิกเหนือกาลเวลา',
    tagEn: 'TIMELESS HERITAGE',
    imageDesktopUrl:
      'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1200&q=85',
    imageMobileUrl: null,
    ctaPrimaryTextTh: 'ค้นพบคอลเลกชันบุรุษ',
    ctaPrimaryTextEn: 'DISCOVER MEN',
    ctaPrimaryLink: '/collections/men',
    ctaSecondaryTextTh: null,
    ctaSecondaryTextEn: null,
    ctaSecondaryLink: null,
    sortOrder: 1,
    isActive: true,
  },

  // 3. Promo Ribbon Strip
  {
    placement: BannerPlacement.PROMO_RIBBON,
    title: 'ENJOY 20% OFF YOUR FIRST ORDER',
    titleTh: 'รับส่วนลดพิเศษ 20% สำหรับคำสั่งซื้อแรกของคุณ',
    titleEn: 'ENJOY 20% OFF YOUR FIRST ORDER',
    subtitle:
      'When shopping new season arrivals over ฿1,000 with complimentary nationwide delivery.',
    subtitleTh:
      'เมื่อช้อปสินค้าคอลเลกชันใหม่ครบ ฿1,000 พร้อมบริการจัดส่งฟรีทั่วประเทศ',
    subtitleEn:
      'When shopping new season arrivals over ฿1,000 with complimentary nationwide delivery.',
    tagTh: 'สิทธิพิเศษต้อนรับลูกค้าใหม่',
    tagEn: 'EXCLUSIVE WELCOME PRIVILEGE',
    couponCode: 'NIDA20',
    imageDesktopUrl:
      'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1920&q=85',
    imageMobileUrl:
      'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1080&q=85',
    ctaPrimaryTextTh: null,
    ctaPrimaryTextEn: null,
    ctaPrimaryLink: '/collections',
    ctaSecondaryTextTh: null,
    ctaSecondaryTextEn: null,
    ctaSecondaryLink: null,
    sortOrder: 0,
    isActive: true,
  },
];

async function main() {
  console.log('🖼️  Starting Safe Idempotent CMS Seeding for NIDA...');

  // 1. Ensure StoreSettings exist (Announcement Bar, Free shipping threshold)
  await seedStoreSettings(prisma);

  // 2. Upsert CMS Banners (Safe update if exists, create if missing)
  let updatedCount = 0;
  let createdCount = 0;

  for (const banner of CMS_BANNERS_DATA) {
    const existing = await prisma.cmsBanner.findFirst({
      where: {
        placement: banner.placement,
        sortOrder: banner.sortOrder,
      },
    });

    if (existing) {
      await prisma.cmsBanner.update({
        where: { id: existing.id },
        data: banner,
      });
      console.log(
        `🔄 [Updated] ${banner.placement} (sort: ${banner.sortOrder}) - "${banner.titleEn.split('\n')[0]}"`,
      );
      updatedCount++;
    } else {
      await prisma.cmsBanner.create({
        data: banner,
      });
      console.log(
        `✅ [Created] ${banner.placement} (sort: ${banner.sortOrder}) - "${banner.titleEn.split('\n')[0]}"`,
      );
      createdCount++;
    }
  }

  console.log(
    `✨ CMS Seeding completed successfully! (${createdCount} created, ${updatedCount} updated).`,
  );
}

main()
  .catch((e) => {
    console.error('❌ CMS seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });


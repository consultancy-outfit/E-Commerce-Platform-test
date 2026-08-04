import 'dotenv/config';
import * as bcrypt from 'bcrypt';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client';

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

async function main() {
  console.log('Seeding local development data...');

  const passwordHash = await bcrypt.hash('Password123!', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      passwordHash,
      firstName: 'Store',
      lastName: 'Admin',
      role: 'SUPER_ADMIN',
      emailVerified: true,
    },
  });

  const customer = await prisma.user.upsert({
    where: { email: 'customer@example.com' },
    update: {},
    create: {
      email: 'customer@example.com',
      passwordHash,
      firstName: 'Test',
      lastName: 'Customer',
      role: 'CUSTOMER',
      emailVerified: true,
      addresses: {
        create: {
          label: 'Home',
          line1: '221B Baker Street',
          city: 'London',
          postalCode: 'NW1 6XE',
          country: 'GB',
          isDefault: true,
        },
      },
    },
  });

  const apparel = await prisma.category.upsert({
    where: { slug: 'apparel' },
    update: {},
    create: { name: 'Apparel', slug: 'apparel', description: 'Clothing and accessories' },
  });

  const electronics = await prisma.category.upsert({
    where: { slug: 'electronics' },
    update: {},
    create: { name: 'Electronics', slug: 'electronics', description: 'Gadgets and devices' },
  });

  const catalog = [
    {
      name: 'Classic Cotton T-Shirt',
      slug: 'classic-cotton-t-shirt',
      description: 'Soft 100% cotton crew-neck tee, pre-shrunk.',
      categoryId: apparel.id,
      brand: 'Northline',
      basePriceCents: 1999,
      attributes: { material: 'cotton', fit: 'regular' },
      variants: [
        { sku: 'TSHIRT-BLK-S', name: 'Black / S', priceCents: 1999, options: { color: 'black', size: 'S' }, stock: 25 },
        { sku: 'TSHIRT-BLK-M', name: 'Black / M', priceCents: 1999, options: { color: 'black', size: 'M' }, stock: 40 },
        { sku: 'TSHIRT-WHT-M', name: 'White / M', priceCents: 1999, options: { color: 'white', size: 'M' }, stock: 3 },
      ],
    },
    {
      name: 'Wireless Noise-Cancelling Headphones',
      slug: 'wireless-noise-cancelling-headphones',
      description: 'Over-ear Bluetooth headphones with 30-hour battery life.',
      categoryId: electronics.id,
      brand: 'Aurex',
      basePriceCents: 24900,
      attributes: { connectivity: 'bluetooth-5.3', batteryHours: 30 },
      variants: [
        { sku: 'HDPH-BLK', name: 'Midnight Black', priceCents: 24900, options: { color: 'black' }, stock: 12 },
        { sku: 'HDPH-SLV', name: 'Silver', priceCents: 25900, options: { color: 'silver' }, stock: 0 },
      ],
    },
  ];

  for (const item of catalog) {
    const { variants, ...product } = item;
    const created = await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: {
        ...product,
        images: {
          create: [{ url: `/images/${product.slug}.jpg`, altText: product.name, position: 0 }],
        },
      },
    });

    for (const variant of variants) {
      const { stock, ...variantData } = variant;
      await prisma.productVariant.upsert({
        where: { sku: variant.sku },
        update: {},
        create: {
          ...variantData,
          productId: created.id,
          inventory: { create: { quantityOnHand: stock, lowStockThreshold: 5 } },
        },
      });
    }
  }

  await prisma.coupon.upsert({
    where: { code: 'WELCOME10' },
    update: {},
    create: {
      code: 'WELCOME10',
      discountType: 'PERCENTAGE',
      discountValue: 10,
      minSubtotalCents: 2000,
      isActive: true,
    },
  });

  console.log('Seed complete.');
  console.log(`  admin:    ${admin.email} / Password123!`);
  console.log(`  customer: ${customer.email} / Password123!`);
  console.log('  coupon:   WELCOME10 (10% off orders over $20)');
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());

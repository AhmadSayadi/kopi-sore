const bcrypt = require('bcryptjs');

async function generateSeed() {
  const hashedPassword = await bcrypt.hash('admin123', 12);
  
  const sql = `-- Seed admin user (password: admin123)
INSERT INTO "users" ("id", "email", "username", "password", "name", "role", "createdAt", "updatedAt")
VALUES (
  'clx1abcdef000001lmnopqrst',
  'admin@kopisore.com',
  'admin',
  '${hashedPassword}',
  'Administrator',
  'SUPER_ADMIN',
  CURRENT_TIMESTAMP,
  CURRENT_TIMESTAMP
)
ON CONFLICT ("username") DO NOTHING;

-- Seed menu items
INSERT INTO "menu_items" ("id", "name", "nameEn", "description", "descriptionEn", "price", "category", "isPopular", "createdAt", "updatedAt")
VALUES 
  (
    'clx1abcdef000002lmnopqrst',
    'Kopi Sore Signature',
    'Kopi Sore Signature',
    'Blend khas dengan aroma yang kuat dan rasa yang seimbang',
    'Special blend with strong aroma and balanced taste',
    25000,
    'signature',
    1,
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
  ),
  (
    'clx1abcdef000003lmnopqrst',
    'Cappuccino Premium',
    'Premium Cappuccino',
    'Espresso dengan foam susu yang creamy dan lembut',
    'Espresso with creamy and smooth milk foam',
    30000,
    'coffee',
    0,
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
  ),
  (
    'clx1abcdef000004lmnopqrst',
    'Matcha Latte',
    'Matcha Latte',
    'Teh hijau premium dengan susu yang creamy',
    'Premium green tea with creamy milk',
    28000,
    'non-coffee',
    1,
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
  )
ON CONFLICT DO NOTHING;

-- Seed locations
INSERT INTO "locations" ("id", "name", "nameEn", "address", "addressEn", "phone", "email", "operatingHours", "operatingHoursEn", "status", "createdAt", "updatedAt")
VALUES 
  (
    'clx1abcdef000005lmnopqrst',
    'Kopi Sore Sudirman',
    'Kopi Sore Sudirman',
    'Jl. Sudirman No. 123, Jakarta Pusat',
    'Jl. Sudirman No. 123, Central Jakarta',
    '+62 21 1234 5678',
    'sudirman@kopisore.com',
    'Senin - Jumat: 07:00 - 22:00, Sabtu - Minggu: 08:00 - 23:00',
    'Monday - Friday: 07:00 - 22:00, Saturday - Sunday: 08:00 - 23:00',
    'ACTIVE',
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
  ),
  (
    'clx1abcdef000006lmnopqrst',
    'Kopi Sore Kemang',
    'Kopi Sore Kemang',
    'Jl. Kemang Raya No. 45, Jakarta Selatan',
    'Jl. Kemang Raya No. 45, South Jakarta',
    '+62 21 2345 6789',
    'kemang@kopisore.com',
    'Senin - Jumat: 07:00 - 22:00, Sabtu - Minggu: 08:00 - 23:00',
    'Monday - Friday: 07:00 - 22:00, Saturday - Sunday: 08:00 - 23:00',
    'ACTIVE',
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
  )
ON CONFLICT DO NOTHING;
`;

  const fs = require('fs');
  fs.writeFileSync('seed-d1.sql', sql);
  console.log('Generated seed-d1.sql with hashed password');
}

generateSeed();

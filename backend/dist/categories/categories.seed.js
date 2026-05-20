"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedCategories = seedCategories;
const category_entity_1 = require("./category.entity");
const categories = [
    { name: 'Elektrik', nameUz: 'Elektrik', icon: '⚡', slug: 'elektrik', description: 'Elektr ta\'mirlash va o\'rnatish xizmatlari' },
    { name: 'Santexnik', nameUz: 'Santexnik', icon: '🔧', slug: 'santexnik', description: 'Suv va kanalizatsiya xizmatlari' },
    { name: 'Duradgor', nameUz: 'Duradgor', icon: '🪚', slug: 'duradgor', description: 'Yog\'och ishlari va mebel ta\'mirlash' },
    { name: 'Rassomchi', nameUz: 'Rassomchi', icon: '🎨', slug: 'rassomchi', description: 'Bo\'yash va dekoratsiya xizmatlari' },
    { name: 'Konditsioner', nameUz: 'Konditsioner', icon: '❄️', slug: 'konditsioner', description: 'Konditsioner o\'rnatish va ta\'mirlash' },
    { name: 'Kompyuter', nameUz: 'Kompyuter', icon: '💻', slug: 'kompyuter', description: 'Kompyuter ta\'mirlash va sozlash' },
    { name: 'Haydovchi', nameUz: 'Haydovchi', icon: '🚗', slug: 'haydovchi', description: 'Yuk tashish va haydovchi xizmatlari' },
    { name: 'Tozalovchi', nameUz: 'Tozalovchi', icon: '🧹', slug: 'tozalovchi', description: 'Uy va ofis tozalash xizmatlari' },
];
async function seedCategories(dataSource) {
    const repo = dataSource.getRepository(category_entity_1.Category);
    for (const cat of categories) {
        const exists = await repo.findOne({ where: { slug: cat.slug } });
        if (!exists) {
            await repo.save(repo.create(cat));
            console.log(`✅ Kategoriya qo'shildi: ${cat.name}`);
        }
    }
}
//# sourceMappingURL=categories.seed.js.map
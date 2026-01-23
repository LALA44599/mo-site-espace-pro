// Script pour générer des produits pour le catalogue

const brands = {
  'Allison': { logo: '/assets/logo-transmission.png', categories: ['Transmission', 'Filtres', 'Joints'] },
  'Carraro': { logo: '/assets/logo-carraro.png', categories: ['Transmission', 'Vérins', 'Joints'] },
  'Bosch': { logo: '/assets/logo-bosch.png', categories: ['Pompes hydrauliques', 'Moteurs hydrauliques', 'Distributeurs'] },
  'Donaldson': { logo: '/assets/logo-donaldson.png', categories: ['Filtres', 'Flexibles', 'Autres accessoires'] },
  'Hydac': { logo: '/assets/logo-hydac.png', categories: ['Pompes hydrauliques', 'Vérins', 'Distributeurs', 'Flexibles', 'Raccords'] },
  'Parker': { logo: 'https://www.secodi.fr/images/logo_parker.png', categories: ['Pompes hydrauliques', 'Vérins', 'Distributeurs', 'Flexibles', 'Raccords'] },
  'Danfoss': { logo: 'https://www.secodi.fr/images/logo_danfoss.png', categories: ['Pompes hydrauliques', 'Moteurs hydrauliques', 'Distributeurs'] },
  'Perkins': { logo: 'https://www.secodi.fr/images/logo_perkins.png', categories: ['Pièces moteur', 'Filtres', 'Joints'] }
};

const productTypes = {
  'Pompes hydrauliques': ['À engrenages', 'À pistons', 'À palettes', 'Électrique'],
  'Vérins': ['Simple effet', 'Double effet', 'Télescopique', 'Sur mesure'],
  'Moteurs hydrauliques': ['À engrenages', 'À pistons', 'Orbital', 'À palettes'],
  'Distributeurs': ['Manuel', 'Électrique', 'Proportionnel', 'Directionnel'],
  'Filtres': ['Huile moteur', 'Carburant', 'Hydraulique', 'Air'],
  'Flexibles': ['Haute pression', 'Moyenne pression', 'Basse pression', 'PTFE'],
  'Raccords': ['BSP', 'JIC', 'Métrique', 'SAE'],
  'Joints': ['Torique', 'Plat', 'À lèvre', 'Métallique'],
  'Transmission': ['Boîte de vitesses', 'Convertisseur', 'Embrayage', 'Arbre'],
  'Pièces moteur': ['Piston', 'Culasse', 'Vilebrequin', 'Segment'],
  'Autres accessoires': ['Manomètre', 'Clapet', 'Réservoir', 'Support']
};

const productNames = {
  'Pompes hydrauliques': ['Pompe hydraulique', 'Groupe de pompe', 'Pompe tandem', 'Pompe de direction'],
  'Vérins': ['Vérin hydraulique', 'Cylindre', 'Vérin de levage', 'Actionneur'],
  'Moteurs hydrauliques': ['Moteur orbital', 'Moteur hydraulique', 'Groupe moteur', 'Motoréducteur'],
  'Distributeurs': ['Distributeur hydraulique', 'Bloc de distribution', 'Commande hydraulique', 'Tiroir hydraulique'],
  'Filtres': ['Filtre à huile', 'Cartouche filtrante', 'Filtre hydraulique', 'Préfiltre'],
  'Flexibles': ['Flexible hydraulique', 'Tuyau haute pression', 'Durite', 'Conduite flexible'],
  'Raccords': ['Raccord hydraulique', 'Embout', 'Coupleur rapide', 'Adaptateur'],
  'Joints': ['Joint torique', 'Kit de joints', 'Joint de culasse', 'Joint d\'étanchéité'],
  'Transmission': ['Boîte de vitesses', 'Convertisseur de couple', 'Kit d\'embrayage', 'Arbre de transmission'],
  'Pièces moteur': ['Kit piston', 'Culasse moteur', 'Vilebrequin', 'Kit de distribution'],
  'Autres accessoires': ['Manomètre hydraulique', 'Clapet anti-retour', 'Réservoir hydraulique', 'Support de pompe']
};

let products = [];
let productId = 25; // Start after existing products

// Distribution: 100 nouveautés, 50 meilleures ventes, 20 promotions
// Target: Minimum 50 products per category per brand

const targetProductsPerBrandCategory = 50;

Object.entries(brands).forEach(([brand, brandInfo]) => {
  brandInfo.categories.forEach(category => {
    const types = productTypes[category] || ['Standard'];
    const names = productNames[category] || ['Produit'];

    for (let i = 0; i < targetProductsPerBrandCategory; i++) {
      const typeName = types[i % types.length];
      const baseName = names[i % names.length];
      const price = Math.round((Math.random() * 2000 + 50) * 100) / 100;
      const stock = Math.floor(Math.random() * 150);

      products.push({
        id: String(productId++),
        name: `${baseName} ${brand} ${typeName} ${String.fromCharCode(65 + (i % 26))}${Math.floor(i / 26) + 1}`,
        brand: brand,
        category: category,
        brandLogo: brandInfo.logo,
        image: '/images/product.png',
        description: `${baseName} ${typeName} haute performance pour applications industrielles et mobiles.`,
        absolute: `${2000000 + productId}`,
        gtin: `${brand.substring(0, 3).toUpperCase()}-${typeName.substring(0, 3).toUpperCase()}-${String(1000 + i).substring(1)}`,
        price: price,
        stock: stock,
        productType: typeName
      });
    }
  });
});

console.log(`Generated ${products.length} products`);
console.log('\nProducts by brand:');
Object.keys(brands).forEach(brand => {
  const count = products.filter(p => p.brand === brand).length;
  console.log(`  ${brand}: ${count} products`);
});

console.log('\nProducts by category:');
const allCategories = [...new Set(Object.values(brands).flatMap(b => b.categories))];
allCategories.forEach(category => {
  const count = products.filter(p => p.category === category).length;
  console.log(`  ${category}: ${count} products`);
});

// Export as TypeScript array
const output = `
import { Product } from './types';

export const PARTNERS = [
  { name: 'Perkins', logo: 'https://www.secodi.fr/images/logo_perkins.png' },
  { name: 'Parker', logo: 'https://www.secodi.fr/images/logo_parker.png' },
  { name: 'Donaldson', logo: 'https://www.secodi.fr/images/logo_donaldson.png' },
  { name: 'Spicer', logo: 'https://www.secodi.fr/images/logo_spicer.png' },
  { name: 'ZF', logo: 'https://www.secodi.fr/images/logo_zf.png' },
  { name: 'Danfoss', logo: 'https://www.secodi.fr/images/logo_danfoss.png' },
  { name: 'Lister Petter', logo: 'https://www.secodi.fr/images/logo_lister.png' },
  { name: 'Hifi Filter', logo: 'https://www.secodi.fr/images/logo_hifi.png' }
];

export const PRODUCTS: Product[] = ${JSON.stringify(products, null, 2)};
`;

import('fs').then(fs => {
  fs.writeFileSync('constants-generated.tsx', output);
  console.log('\n✅ File generated: constants-generated.tsx');
  console.log(`Total products: ${products.length}`);
});

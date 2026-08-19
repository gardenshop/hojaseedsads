/**
 * Master product dataset for HojaWinterTransformation90.
 *
 * Visual advertising data only -- no agricultural claims are stored here.
 *
 * assetStatus:
 *  - "photo"   : a verified real photograph exists locally for at least the
 *                mature/harvest stage of this exact crop (see *Asset field).
 *  - "shared"  : no photo of this exact variety exists; the entry visually
 *                borrows a same-species/closest-biologically-correct photo
 *                or the category's real video footage instead (recorded in
 *                docs/TRANSFORMATION_ASSET_STATUS.md). Never a different
 *                vegetable species.
 *  - "missing" : no dedicated real image exists; the product is shown as a
 *                name/Urdu-name card over real chapter environment footage
 *                only, with no claimed growth-stage photo.
 *
 * Asset paths are relative to /public and loaded with staticFile().
 * Genuine Hoja Seeds packaging does not exist per-product on the live site
 * (verified against the live product API, see docs/ASSET_MANIFEST.md), so
 * packetAsset points to the genuine Hoja category collection image for the
 * product's chapter, not a fabricated individual packet.
 */

export type AssetStatus = 'photo' | 'shared' | 'missing';

export type Category =
  | 'Leafy Greens'
  | 'Roots and Bulbs'
  | 'Brassicas'
  | 'Peas and Pods'
  | 'Chillies and Peppers'
  | 'Eggplants and Tomato'
  | 'Herbs and Specialty Greens'
  | 'Premium and Exotic Winter Collection'
  | 'Edible Winter Flowers';

export interface WinterProduct {
  id: number;
  name: string;
  urduName: string;
  category: Category;
  packetAsset: string | null;
  seedlingAsset: string | null;
  youngPlantAsset: string | null;
  maturePlantAsset: string | null;
  harvestAsset: string | null;
  assetStatus: AssetStatus;
  hero?: boolean;
}

const HOJA_VEGETABLE_PACKET = 'web-assets/original/vegetable-seeds.webp';
const HOJA_FLOWER_PACKET = 'web-assets/original/flower-seeds.webp';
const HOJA_MIX_PACKET = 'web-assets/original/mix-seeds.webp';
const SEEDLING_SOIL = 'plants/seedling-soil.jpg';
const SEEDLING_GERM = 'plants/seedling-germ.jpg';
const SEEDLING_TOMATO = 'plants/seedling-tomato.jpg';

export const WINTER_PRODUCTS: WinterProduct[] = [
  // Leafy Greens
  {id: 1, name: 'Spinach', urduName: 'Palak', category: 'Leafy Greens', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/spinach.jpg', harvestAsset: 'plants/spinach.jpg', assetStatus: 'photo'},
  {id: 2, name: 'Fenugreek', urduName: 'Methi', category: 'Leafy Greens', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/fenugreek.jpg', harvestAsset: 'plants/fenugreek.jpg', assetStatus: 'photo'},
  {id: 3, name: 'Mustard Greens', urduName: 'Sarson', category: 'Leafy Greens', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: null, harvestAsset: null, assetStatus: 'missing'},
  {id: 4, name: 'Coriander', urduName: 'Dhania', category: 'Leafy Greens', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/coriander.jpg', harvestAsset: 'plants/coriander.jpg', assetStatus: 'photo'},
  {id: 5, name: 'Green Lettuce', urduName: '', category: 'Leafy Greens', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: 'plants/lettuce-iceberg.jpg', maturePlantAsset: 'plants/lettuce-green.jpg', harvestAsset: 'plants/lettuce-green.jpg', assetStatus: 'photo'},
  {id: 6, name: 'Purple Lettuce', urduName: '', category: 'Leafy Greens', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/lettuce-purple.jpg', harvestAsset: 'plants/lettuce-purple.jpg', assetStatus: 'photo'},
  {id: 7, name: 'Iceberg Lettuce', urduName: '', category: 'Leafy Greens', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/lettuce-iceberg.jpg', harvestAsset: 'plants/lettuce-iceberg.jpg', assetStatus: 'shared'},
  {id: 8, name: 'Kale', urduName: '', category: 'Leafy Greens', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/kale.jpg', harvestAsset: 'plants/kale.jpg', assetStatus: 'photo'},

  // Roots and Bulbs
  {id: 9, name: 'Breakfast Radish', urduName: '', category: 'Roots and Bulbs', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: 'plants/seedling-brassica.jpg', youngPlantAsset: null, maturePlantAsset: 'plants/radish.jpg', harvestAsset: 'plants/radish.jpg', assetStatus: 'shared'},
  {id: 10, name: 'Round Red Radish', urduName: '', category: 'Roots and Bulbs', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: 'plants/seedling-brassica.jpg', youngPlantAsset: null, maturePlantAsset: 'plants/radish.jpg', harvestAsset: 'plants/radish.jpg', assetStatus: 'photo', hero: true},
  {id: 11, name: 'Long White Radish', urduName: 'Muli', category: 'Roots and Bulbs', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: 'plants/seedling-brassica.jpg', youngPlantAsset: null, maturePlantAsset: 'plants/radish-white.jpg', harvestAsset: 'plants/radish-white.jpg', assetStatus: 'shared'},
  {id: 12, name: 'Blue and White Turnip', urduName: '', category: 'Roots and Bulbs', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/turnip.jpg', harvestAsset: 'plants/turnip.jpg', assetStatus: 'photo'},
  {id: 13, name: 'Yellow Turnip', urduName: 'Shaljam', category: 'Roots and Bulbs', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/turnip-white.jpg', harvestAsset: 'plants/turnip-white.jpg', assetStatus: 'shared'},
  {id: 14, name: 'Beetroot', urduName: 'Chukandar', category: 'Roots and Bulbs', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/beetroot.jpg', harvestAsset: 'plants/beetroot.jpg', assetStatus: 'photo'},
  {id: 15, name: 'Garlic', urduName: 'Lehsan', category: 'Roots and Bulbs', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/garlic.jpg', harvestAsset: 'plants/garlic.jpg', assetStatus: 'photo'},
  {id: 16, name: 'Onion', urduName: 'Pyaaz', category: 'Roots and Bulbs', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/onion.jpg', harvestAsset: 'plants/onion.jpg', assetStatus: 'photo'},

  // Brassicas
  {id: 17, name: 'Cauliflower', urduName: 'Phool Gobhi', category: 'Brassicas', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: 'plants/seedling-brassica.jpg', youngPlantAsset: null, maturePlantAsset: 'plants/cauliflower.jpg', harvestAsset: 'plants/cauliflower.jpg', assetStatus: 'photo', hero: true},
  {id: 18, name: 'Green Cabbage', urduName: '', category: 'Brassicas', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: 'plants/seedling-brassica.jpg', youngPlantAsset: null, maturePlantAsset: 'plants/cabbage-green.jpg', harvestAsset: 'plants/cabbage-green.jpg', assetStatus: 'photo'},
  {id: 19, name: 'Purple Cabbage', urduName: '', category: 'Brassicas', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: 'plants/seedling-brassica.jpg', youngPlantAsset: null, maturePlantAsset: 'plants/cabbage-red.jpg', harvestAsset: 'plants/cabbage-red.jpg', assetStatus: 'photo', hero: true},
  {id: 20, name: 'Yellow Cabbage', urduName: 'Band Gobhi', category: 'Brassicas', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: 'plants/seedling-brassica.jpg', youngPlantAsset: null, maturePlantAsset: 'plants/cabbage-green.jpg', harvestAsset: 'plants/cabbage-green.jpg', assetStatus: 'shared'},
  {id: 21, name: 'Broccoli', urduName: '', category: 'Brassicas', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: 'plants/seedling-brassica.jpg', youngPlantAsset: null, maturePlantAsset: 'plants/broccoli.jpg', harvestAsset: 'plants/broccoli.jpg', assetStatus: 'photo', hero: true},

  // Peas and Pods
  {id: 22, name: 'Long Green Peas', urduName: 'Matar', category: 'Peas and Pods', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/peas.jpg', harvestAsset: 'plants/peas.jpg', assetStatus: 'photo', hero: true},
  {id: 23, name: 'Radish Pods', urduName: 'Mongray', category: 'Peas and Pods', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: 'plants/seedling-brassica.jpg', youngPlantAsset: null, maturePlantAsset: null, harvestAsset: null, assetStatus: 'missing'},

  // Eggplants and Tomato (cucumber grouped here visually as vine fruit)
  {id: 24, name: 'Cucumber', urduName: 'Kheera', category: 'Eggplants and Tomato', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/cucumber.jpg', harvestAsset: 'plants/cucumber.jpg', assetStatus: 'photo'},

  // Chillies and Peppers
  {id: 25, name: 'Sky Red Chilli', urduName: '', category: 'Chillies and Peppers', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/chilli.jpg', harvestAsset: 'plants/chilli.jpg', assetStatus: 'photo', hero: true},
  {id: 26, name: 'Siam Hot Chilli', urduName: '', category: 'Chillies and Peppers', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/chilli.jpg', harvestAsset: 'plants/chilli.jpg', assetStatus: 'shared'},
  {id: 27, name: 'Golden Hot Chilli', urduName: '', category: 'Chillies and Peppers', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/chilli.jpg', harvestAsset: 'plants/chilli.jpg', assetStatus: 'shared'},
  {id: 28, name: 'Advanta 509', urduName: '', category: 'Chillies and Peppers', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/chilli.jpg', harvestAsset: 'plants/chilli.jpg', assetStatus: 'shared'},
  {id: 29, name: 'Gola Peshawari', urduName: '', category: 'Chillies and Peppers', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/chilli.jpg', harvestAsset: 'plants/chilli.jpg', assetStatus: 'shared'},
  {id: 30, name: 'Tatapuri', urduName: '', category: 'Chillies and Peppers', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/chilli.jpg', harvestAsset: 'plants/chilli.jpg', assetStatus: 'shared'},
  {id: 31, name: 'Long Cayenne', urduName: '', category: 'Chillies and Peppers', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/chilli.jpg', harvestAsset: 'plants/chilli.jpg', assetStatus: 'shared'},
  {id: 32, name: 'Lawangi', urduName: '', category: 'Chillies and Peppers', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/chilli.jpg', harvestAsset: 'plants/chilli.jpg', assetStatus: 'shared'},
  {id: 33, name: 'Talhari', urduName: '', category: 'Chillies and Peppers', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/chilli.jpg', harvestAsset: 'plants/chilli.jpg', assetStatus: 'shared'},
  {id: 34, name: 'Sanam Chilli', urduName: '', category: 'Chillies and Peppers', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/chilli.jpg', harvestAsset: 'plants/chilli.jpg', assetStatus: 'shared'},
  {id: 35, name: 'Ghotki', urduName: '', category: 'Chillies and Peppers', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/chilli.jpg', harvestAsset: 'plants/chilli.jpg', assetStatus: 'shared'},
  {id: 36, name: 'Jalapeno', urduName: '', category: 'Chillies and Peppers', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/chilli.jpg', harvestAsset: 'plants/chilli.jpg', assetStatus: 'shared'},
  {id: 37, name: 'Green Chili Varieties', urduName: 'Sabz Mirch', category: 'Chillies and Peppers', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/chilli.jpg', harvestAsset: 'plants/chilli.jpg', assetStatus: 'shared'},
  {id: 38, name: 'Red, Yellow and Green Bell Peppers', urduName: 'Shimla Mirch', category: 'Chillies and Peppers', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/bell-pepper.jpg', harvestAsset: 'plants/bell-pepper.jpg', assetStatus: 'photo', hero: true},

  // Eggplants and Tomato
  {id: 39, name: 'White Eggplant', urduName: '', category: 'Eggplants and Tomato', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_TOMATO, youngPlantAsset: null, maturePlantAsset: 'plants/eggplant-white.jpg', harvestAsset: 'plants/eggplant-white.jpg', assetStatus: 'photo'},
  {id: 40, name: 'Long White Eggplant', urduName: '', category: 'Eggplants and Tomato', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_TOMATO, youngPlantAsset: null, maturePlantAsset: 'plants/eggplant-white.jpg', harvestAsset: 'plants/eggplant-white.jpg', assetStatus: 'shared'},
  {id: 41, name: 'Purple Eggplant', urduName: '', category: 'Eggplants and Tomato', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_TOMATO, youngPlantAsset: null, maturePlantAsset: 'plants/eggplant.jpg', harvestAsset: 'plants/eggplant.jpg', assetStatus: 'photo', hero: true},
  {id: 42, name: 'Round Black Eggplant', urduName: 'Baingan', category: 'Eggplants and Tomato', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_TOMATO, youngPlantAsset: null, maturePlantAsset: 'plants/eggplant.jpg', harvestAsset: 'plants/eggplant.jpg', assetStatus: 'shared'},
  {id: 43, name: 'Tomatoes', urduName: 'Tamatar', category: 'Eggplants and Tomato', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_TOMATO, youngPlantAsset: null, maturePlantAsset: 'plants/tomato.jpg', harvestAsset: 'plants/tomato.jpg', assetStatus: 'photo', hero: true},

  // Herbs and Specialty Greens
  {id: 44, name: 'Leeks', urduName: '', category: 'Herbs and Specialty Greens', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/leek.jpg', harvestAsset: 'plants/leek.jpg', assetStatus: 'photo'},
  {id: 45, name: 'Celery', urduName: '', category: 'Herbs and Specialty Greens', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/celery.jpg', harvestAsset: 'plants/celery.jpg', assetStatus: 'photo'},
  {id: 46, name: 'Mint', urduName: 'Poodina', category: 'Herbs and Specialty Greens', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: null, harvestAsset: null, assetStatus: 'shared'},
  {id: 47, name: 'Swiss Chard', urduName: '', category: 'Herbs and Specialty Greens', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/swiss-chard.jpg', harvestAsset: 'plants/swiss-chard.jpg', assetStatus: 'photo'},
  {id: 48, name: 'Brussels Sprouts', urduName: '', category: 'Herbs and Specialty Greens', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: 'plants/seedling-brassica.jpg', youngPlantAsset: null, maturePlantAsset: 'plants/brussels-sprouts.jpg', harvestAsset: 'plants/brussels-sprouts.jpg', assetStatus: 'photo'},
  {id: 49, name: 'Bok Choy', urduName: '', category: 'Herbs and Specialty Greens', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: 'plants/seedling-brassica.jpg', youngPlantAsset: null, maturePlantAsset: null, harvestAsset: null, assetStatus: 'missing'},
  {id: 50, name: 'Asparagus', urduName: '', category: 'Herbs and Specialty Greens', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: null, harvestAsset: null, assetStatus: 'missing'},
  {id: 51, name: 'Fennel', urduName: 'Saunf', category: 'Herbs and Specialty Greens', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/fennel.jpg', harvestAsset: 'plants/fennel.jpg', assetStatus: 'photo'},
  {id: 52, name: 'Rocket Leaves', urduName: 'Arugula', category: 'Herbs and Specialty Greens', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/rocket.jpg', harvestAsset: 'plants/rocket.jpg', assetStatus: 'photo'},
  {id: 53, name: 'Endive', urduName: '', category: 'Herbs and Specialty Greens', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: null, harvestAsset: null, assetStatus: 'missing'},
  {id: 54, name: 'Parsley', urduName: '', category: 'Herbs and Specialty Greens', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: null, harvestAsset: null, assetStatus: 'shared'},
  {id: 55, name: 'Dill', urduName: 'Sowa', category: 'Herbs and Specialty Greens', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: null, harvestAsset: null, assetStatus: 'missing'},
  {id: 56, name: 'Mustard Seeds Green', urduName: 'Rai', category: 'Herbs and Specialty Greens', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: null, harvestAsset: null, assetStatus: 'missing'},
  {id: 57, name: 'Spring Onion', urduName: 'Hari Pyaaz', category: 'Herbs and Specialty Greens', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/spring-onion.jpg', harvestAsset: 'plants/spring-onion.jpg', assetStatus: 'photo'},

  // Premium and Exotic Winter Collection
  {id: 58, name: 'Artichoke', urduName: '', category: 'Premium and Exotic Winter Collection', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/artichoke.jpg', harvestAsset: 'plants/artichoke.jpg', assetStatus: 'photo', hero: true},
  {id: 59, name: 'Rainbow Chard', urduName: '', category: 'Premium and Exotic Winter Collection', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/swiss-chard.jpg', harvestAsset: 'plants/swiss-chard.jpg', assetStatus: 'shared'},
  {id: 60, name: 'Purple Kohlrabi', urduName: '', category: 'Premium and Exotic Winter Collection', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/kohlrabi-purple.jpg', harvestAsset: 'plants/kohlrabi-purple.jpg', assetStatus: 'photo'},
  {id: 61, name: 'Romanesco Broccoli', urduName: '', category: 'Premium and Exotic Winter Collection', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: 'plants/seedling-brassica.jpg', youngPlantAsset: null, maturePlantAsset: 'plants/romanesco.jpg', harvestAsset: 'plants/romanesco.jpg', assetStatus: 'photo', hero: true},
  {id: 62, name: 'Ornamental Kale', urduName: '', category: 'Premium and Exotic Winter Collection', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: 'plants/seedling-brassica.jpg', youngPlantAsset: null, maturePlantAsset: 'plants/ornamental-kale.jpg', harvestAsset: 'plants/ornamental-kale.jpg', assetStatus: 'photo'},
  {id: 63, name: 'Red Mustard Greens', urduName: '', category: 'Premium and Exotic Winter Collection', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/mustard-greens.jpg', harvestAsset: 'plants/mustard-greens.jpg', assetStatus: 'photo'},
  {id: 64, name: 'Purple Bush Beans', urduName: '', category: 'Premium and Exotic Winter Collection', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: null, harvestAsset: null, assetStatus: 'missing'},
  {id: 65, name: 'Tri-Color Sage', urduName: '', category: 'Premium and Exotic Winter Collection', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: null, harvestAsset: null, assetStatus: 'missing'},
  {id: 66, name: 'Red Veined Sorrel', urduName: '', category: 'Premium and Exotic Winter Collection', packetAsset: HOJA_VEGETABLE_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: null, harvestAsset: null, assetStatus: 'missing'},

  // Edible Winter Flowers
  {id: 67, name: 'Nasturtiums', urduName: 'Edible Winter Flowers', category: 'Edible Winter Flowers', packetAsset: HOJA_FLOWER_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/nasturtium.jpg', harvestAsset: 'plants/nasturtium.jpg', assetStatus: 'photo', hero: true},
  {id: 68, name: 'Calendula', urduName: 'Edible Winter Flowers', category: 'Edible Winter Flowers', packetAsset: HOJA_FLOWER_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/calendula.jpg', harvestAsset: 'plants/calendula.jpg', assetStatus: 'photo', hero: true},
  {id: 69, name: 'Borage', urduName: '', category: 'Edible Winter Flowers', packetAsset: HOJA_FLOWER_PACKET, seedlingAsset: SEEDLING_SOIL, youngPlantAsset: null, maturePlantAsset: 'plants/borage.jpg', harvestAsset: 'plants/borage.jpg', assetStatus: 'photo'},
];

export const CATEGORY_ORDER: Category[] = [
  'Leafy Greens',
  'Roots and Bulbs',
  'Brassicas',
  'Peas and Pods',
  'Chillies and Peppers',
  'Eggplants and Tomato',
  'Herbs and Specialty Greens',
  'Premium and Exotic Winter Collection',
  'Edible Winter Flowers',
];

export const HOJA_LOGO = 'web-assets/original/hoja-seeds-logo.png';
export const HOJA_MIX_COLLECTION = HOJA_MIX_PACKET;

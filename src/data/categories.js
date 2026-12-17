import sportImg from '../components/assets/sportbike/sport_01.jpg';
import nakedImg from '../components/assets/nakedbike/naked_01.jpg';
import adventureImg from '../components/assets/adventure/adv_01.jpg';
import classicImg from '../components/assets/classic_caferace/r9tclassic.jpg';
import bannerMotor from '../components/assets/banner/motor_banner.png';
import bannerSport from '../components/assets/banner/banner_sportbike.png';
import bannerNaked from '../components/assets/banner/banner_nakedbike.png';
import bannerAdventure from '../components/assets/banner/banner_adventure.png';
import bannerClassic from '../components/assets/banner/banner_classic.png';

// slug matches both the URL path and the `category` field stored in the backend
export const CATEGORIES = [
  {
    slug: 'sport-bike',
    name: 'Sport Bike',
    tagline: 'Race-bred speed and razor-sharp handling, every time you twist the throttle.',
    image: sportImg,
    banner: bannerSport,
  },
  {
    slug: 'naked-bike',
    name: 'Naked Bike',
    tagline: 'Bare-bones design, instant response and a street-ready attitude.',
    image: nakedImg,
    banner: bannerNaked,
  },
  {
    slug: 'adventure',
    name: 'Adventure',
    tagline: 'Built for every road, from city streets to mountain passes.',
    image: adventureImg,
    banner: bannerAdventure,
  },
  {
    slug: 'classic',
    name: 'Classic',
    tagline: 'Timeless style and craftsmanship, each with a story of its own.',
    image: classicImg,
    banner: bannerClassic,
  },
];

export const ALL_CATEGORY = {
  slug: 'motor',
  name: 'All Motorcycles',
  tagline: 'Every model currently on the showroom floor.',
  banner: bannerMotor,
};

export const getCategory = (slug) =>
  slug === ALL_CATEGORY.slug ? ALL_CATEGORY : CATEGORIES.find((c) => c.slug === slug);

export const getCategoryName = (slug) => getCategory(slug)?.name ?? slug;

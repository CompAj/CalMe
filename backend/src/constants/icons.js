// src/constants/icons.js
export const FOOD_ICONS = {
  biryani: {
    id: 'FOOD_BIRYANI',
    path: '/images/food-icons/biryani.png',
    name: 'Biryani'
  },
  donut: {
    id: 'FOOD_DONUT',
    path: '/images/food-icons/donut.png',
    name: 'Donut'
  },
  drink: {
    id: 'FOOD_DRINK',
    path: '/images/food-icons/drink.png',
    name: 'Drink'
  },
  hamburger: {
    id: 'FOOD_HAMBURGER',
    path: '/images/food-icons/hamburger.png',
    name: 'Hamburger'
  },
  meat: {
    id: 'FOOD_MEAT',
    path: '/images/food-icons/meat.png',
    name: 'Meat'
  },
  pizza: {
    id: 'FOOD_PIZZA',
    path: '/images/food-icons/pizza.png',
    name: 'Pizza'
  },
  rice: {
    id: 'FOOD_RICE',
    path: '/images/food-icons/rice.png',
    name: 'Rice'
  },
  soda: {
    id: 'FOOD_SODA',
    path: '/images/food-icons/soda.png',
    name: 'Soda'
  },
  vegetable: {
    id: 'FOOD_VEGETABLE',
    path: '/images/food-icons/vegetable.png',
    name: 'Vegetable'
  }
};

// Helper function to get icon info by name
export function getIconInfo(iconName) {
  const iconKey = iconName.toLowerCase();
  const iconInfo = FOOD_ICONS[iconKey];
  
  if (!iconInfo) {
    // Return a default icon if the requested one doesn't exist
    return {
      iconId: 'FOOD_DEFAULT',
      iconUrl: '/images/food-icons/pizza.png', // Using pizza as default since you don't have a default icon
      iconName: 'Food Item'
    };
  }
  
  return {
    iconId: iconInfo.id,
    iconUrl: iconInfo.path,
    iconName: iconInfo.name
  };
}

// Optional: Export an array of all available icon names for dropdowns/selection
//export const AVAILABLE_ICONS = Object.keys(FOOD_ICONS);
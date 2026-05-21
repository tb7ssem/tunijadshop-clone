const products = [
  {
    id: 1,
    name: "SUPPORT MURAL MOBILE HOME",
    price: "35,000 د.ت",
    oldPrice: "45,000 د.ت",
    image: "https://via.placeholder.com/150",
    description: "Support mural pour TV, flexible et robuste.",
  },
  {
    id: 2,
    name: "SUPPORT MURAL FIXE POUR TV",
    price: "22,000 د.ت",
    oldPrice: "30,000 د.ت",
    image: "https://via.placeholder.com/150",
    description: "Support mural fixe pour une installation épurée.",
  },
  {
    id: 3,
    name: "ÉCOUTEURS BLUETOOTH",
    price: "89,000 د.ت",
    oldPrice: "100,000 د.ت",
    image: "https://via.placeholder.com/150",
    description: "Écouteurs sans fil avec une excellente qualité sonore.",
  },
  {
    id: 4,
    name: 'TV Orient 32" Avec TNT',
    price: "369,000 د.ت",
    oldPrice: "400,000 د.ت",
    image: "https://via.placeholder.com/150",
    description: "Téléviseur Orient 32 pouces avec TNT intégrée.",
  },
];

const categories = [
  {
    name: "Accessoires et Périphériques",
    image: "https://via.placeholder.com/150",
    count: "32 produit",
  },
  {
    name: "Accessoires Téléviseurs",
    image: "https://via.placeholder.com/150",
    count: "4 produit",
  },
  {
    name: "ANDROID TV BOX",
    image: "https://via.placeholder.com/150",
    count: "1 produit",
  },
  {
    name: "Cables & Adaptateurs",
    image: "https://via.placeholder.com/150",
    count: "6 produit",
  },
];

export const fetchProducts = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products);
    }, 500);
  });
};

export const fetchProductById = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products.find((p) => p.id === parseInt(id)));
    }, 500);
  });
};

export const fetchCategories = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(categories);
    }, 500);
  });
};

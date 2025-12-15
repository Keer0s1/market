import card1 from "../assets/products/1card.png";
import card2 from "../assets/products/2card.png";
import card3 from "../assets/products/3card.png";
import card4 from "../assets/products/4card.png";
import card5 from "../assets/products/5card.png";
import card6 from "../assets/products/6card.png";

const mockProducts = {
  1: {
    id: 1,
    brand: "ХИТ",
    premium: false,
    price: "2 800 ₽",
    originalPrice: "3 500 ₽",
    name: "Футболка мужская Комары",
    description: "Мужская футболка из 100% хлопка с уникальным принтом.",
    isNew: false,
    image: card1,
    images: [card1, card2, card3],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Черный", "Белый", "Серый"],
    features: ["100% хлопок", "Устойчивая печать", "Машинная стирка"],
    category: "Футболки",
    inStock: true,
    discount: 20
  },
  2: {
    id: 2,
    brand: "",
    premium: false,
    price: "2 700 ₽",
    name: "Свитшот женский укороченный Yamal est.2017",
    description: "Укороченный свитшот для женщин из мягкого футера.",
    isNew: false,
    image: card2,
    images: [card2, card1],
    sizes: ["XS", "S", "M", "L"],
    inStock: true
  },
  3: {
    id: 3,
    brand: "SALE",
    premium: false,
    price: "1 550 ₽",
    originalPrice: "2 200 ₽",
    name: "Шапка Yamal с помпоном",
    description: "Теплая шапка с помпоном.",
    isNew: true,
    image: card3,
    images: [card3, card1, card2],
    sizes: ["Универсальный"],
    colors: ["Черная", "Серая", "Синяя", "Красная"],
    discount: 30,
    inStock: true
  },
  4: {
    id: 4,
    brand: "SALE",
    premium: false,
    price: "640 ₽",
    originalPrice: "800 ₽",
    name: "Брелок фирменный «Созвездие»",
    description: "Фирменный брелок с символикой бренда.",
    isNew: false,
    image: card4,
    images: [card4, card3],
    discount: 20,
    inStock: true
  },
  5: {
    id: 5,
    brand: "",
    premium: false,
    price: "3 850 ₽",
    name: "Шорты мужские Yamal",
    description: "Мужские шорты для спорта и отдыха.",
    isNew: true,
    image: card5,
    images: [card5, card1, card4],
    sizes: ["S", "M", "L", "XL"],
    inStock: true
  },
  6: {
    id: 6,
    brand: "",
    premium: true,
    price: "10 000 ₽",
    name: "Сертификат Yamal 10000",
    description: "Подарочный сертификат на 10 000 рублей.",
    isNew: false,
    image: card6,
    images: [card6],
    inStock: true
  }
};   

export async function getProducts() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockProducts), 800);
  });
}

export async function getProductById(id) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockProducts[id] || null), 600);
  });
}

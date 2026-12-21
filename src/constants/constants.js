import { title } from "motion/react-client";

const ESPRESSO = ["1 shot", "2 shots"];
const TYPE = ["iced", "hot"];
const COLD_FOAM = [
	"None",
	"Vanilla", 
  "Blueberry",
	"Maple Cinnamon", 
	"Caramel", 
  "Coconut", 
  "Cookie Butter", 
  "Gingerbread",
  "Teddy Graham"
];
const DAIRY = [
  "Whole Milk", 
  "2% Milk", 
  "Oat Milk"
];

export const CUSTOMIZE_OPTIONS = [
  {
    label: "shot options", 
    options: ESPRESSO
  }, 

  {
    label: "type", 
    options: TYPE
  }, 

  {
    label: "dairy", 
    options: DAIRY
  },

  { 
    label: "cold foam", 
    options: COLD_FOAM
  }
]

export const SPECIALTY_LATTES = [
  {
    id: "vanilla-latte",
    title: "Vanilla Latte", 
    options: CUSTOMIZE_OPTIONS, 
    type: "espresso",
    imgSrc: "/Drinks/vanilla.svg",
    shadowSrc: "/Drinks/vanilla-shadow.png",
    menu: "specialty coffees", //regular picture
  },
  {
    id: "tiramisu-latte", 
    title: "Tiramisu Latte", 
    options: CUSTOMIZE_OPTIONS, 
    defaultColdFoam: "Tiramisu", 
    type: "espresso", 
    imgSrc: "/Drinks/tiramisu.svg",
    shadowSrc: "/Drinks/tiramisu-shadow.png",
    menu: "specialty coffees"
  },
  {
    id: "cookie-butter",
    title: "Cookie Butter", 
    options: CUSTOMIZE_OPTIONS, 
    defaultColdFoam: "Cookie Butter",
    type: "espresso",
    imgSrc: "/Drinks/cookie-butter.svg",
    shadowSrc: "/Drinks/cookie-butter-shadow.png",
    menu: "specialty coffees" //regular picture but smear cookie butter around cup
  }, 
  {
    id: "maple-cinnamon-latte",
    title: "Maple Cinnamon Latte", 
    options: CUSTOMIZE_OPTIONS, 
    defaultColdFoam: "Maple Cinnamon",
    type: "espresso",
    imgSrc: "/Drinks/maple-cinnamon.svg",
    shadowSrc: "/Drinks/maple-cinnamon-shadow.png",
    menu: "specialty coffees" //picture w/ maple cinnamon cold foam(cinnamon)
  }, 
  {
    id: "salted-caramel-latte", 
    title: "Salted Caramel Latte", 
    options: CUSTOMIZE_OPTIONS, 
    type: "espresso",
    imgSrc: "/Drinks/salted-caramel.svg",
    shadowSrc: "/Drinks/salted-caramel-shadow.png",
    menu: "specialty coffees" 
  }, 
  {
    id:"gingerbread-latte", 
    title: "Gingerbread Latte", 
    options: CUSTOMIZE_OPTIONS, 
    defaultColdFoam: "Gingerbread",
    type: "espresso",
    imgSrc: "/Drinks/gingerbread.svg",
    shadowSrc: "/Drinks/gingerbread-shadow.png",
    menu: "specialty coffees"
  },
  {
    id: "blueberry latte", 
    title: "Blueberry Latte", 
    options: CUSTOMIZE_OPTIONS, 
    defaultColdFoam: "Blueberry",
    type: "espresso",
    imgSrc: "/Drinks/blueberry.svg",
    shadowSrc: "/Drinks/blueberry-shadow.png",
    menu: "specialty coffees" //smear blueberry syrup with cold foam 
  },
  { 
    id: "teddy-graham-latte", 
    title: "Teddy Graham Latte", 
    defaultColdFoam: "Teddy Graham",
    options: CUSTOMIZE_OPTIONS, 
    type: "espresso",
    imgSrc: "/Drinks/teddy-graham.svg",
    shadowSrc: "/Drinks/teddy-graham-shadow.png",
    menu: "specialty coffees" //regular picture
  }, 
  {
    id: "coconut-latte", 
    title: "Coconut Latte", 
    options: CUSTOMIZE_OPTIONS, 
    defaultColdFoam: "Coconut",
    type: "espresso",
    imgSrc: "/Drinks/coconut.svg",
    shadowSrc: "/Drinks/coconut-shadow.png",
    menu: "specialty coffees" //picutre w/ coconut cold foam(coconut flakes)
  }, 
  {
    id: "spanish-latte", 
    title: "Spanish Latte", 
    options: CUSTOMIZE_OPTIONS, 
    type: "espresso",
    imgSrc: "/Drinks/spanish.svg",
    shadowSrc: "/Drinks/spanish-shadow.png",
    menu: "spcialty coffees"
  }, 
  {
    id: "strawberry-matcha-latte", 
    title: "Strawberry Matcha Latte", 
    options: CUSTOMIZE_OPTIONS, 
    type: "matcha", 
    imgSrc: "/Drinks/strawberry-matcha.svg",
    shadowSrc: "/Drinks/strawberry-matcha-shadow.png",
    menu: "specialty coffees", 
  },
  {
    id: "coconut-matcha-latte", 
    title: "Coconut Matcha Latte", 
    options: CUSTOMIZE_OPTIONS,
    type: "matcha", 
    imgSrc: "/Drinks/coconut-matcha.svg",
    shadowSrc: "/Drinks/coconut-matcha-shadow.png",
    menu: "specialty coffees", 
  },
  {
    id: "vanilla-matcha-latte", 
    title: "Vanilla Matcha Latte", 
    options: CUSTOMIZE_OPTIONS, 
    type: "matcha", 
    imgSrc: "/Drinks/vanilla-matcha.svg",
    shadowSrc: "/Drinks/vanilla-matcha-shadow.png",
    menu: "specialty coffees", 
  },
  { 
    id: "chai-latte", 
    title: "Chai Latte", 
    type: "chai", 
    imgSrc: "/Group 178.png",
    menu: "speicalty coffees"
  }
]


export const CLASSIC_COFFEES = [
  {
    id: "latte", 
    title: "Latte", 
    options: CUSTOMIZE_OPTIONS, 
    menu: "classic coffees", 
    imgSrc: "/Drinks/latte.svg"
  }, 
  {
    id: "cappuccino", 
    title: "Cappuccino", 
    options: CUSTOMIZE_OPTIONS,
    menu: "classic coffees", 
    imgSrc: "/Drinks/cappuccino.svg"
  }, 
  {
    id: "mocha", 
    title: "Mocha", 
    options: CUSTOMIZE_OPTIONS, 
    menu: "classic coffees",
    imgSrc: "/Drinks/hot-chocolate.svg"
  },
  {
    id: "americano", 
    title: "Americano", 
    options: CUSTOMIZE_OPTIONS, 
    menu: "classic coffees", 
    imgSrc: "/Drinks/americano.svg"
  }
]

export const OTHER_DRINKS = [
  {
    id: "hot-chocolate", 
    title: "Hot Chocolate",
    menu: "other drinks", 
    imgSrc: "/Drinks/hot-chocolate.svg"
  }, 
  // {
  //   id: "thai-iced-tea", 
  //   title: "Thai Iced Tea", 
  //   menu: "other drinks",
  //   imgSrc: "/Drinks/teddy-graham.svg"
  // }, 
]
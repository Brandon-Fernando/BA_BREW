
const ESPRESSO = ["1 shot", "2 shots"];
const TYPE = ["iced", "hot"];
const COLD_FOAM = [
	"None",
	"Vanilla", 
  "Blueberry",
	"Maple Cinnamon", 
	"Caramel", 
  "Coconut", 
  "Pumpkin Spiced", 
  "Cookie Butter", 
  "Gingerbread"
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

export const SPECIALTY_COFFEES = [
  {
    id: "vanilla",
    title: "Vanilla", 
    options: CUSTOMIZE_OPTIONS, 
    menu: "specialty coffees" //regular picture
  }, 
  // {
  //   id: "pumpkin-spiced",
  //   title: "Pumpkin Spiced", 
  //   options: CUSTOMIZE_OPTIONS, 
  //   menu: "specialty coffees"
  // }, 
  {
    id: "banana-bread", 
    title: "Banana Bread", 
    options: CUSTOMIZE_OPTIONS, 
    menu: "specialty coffees"
  },
  {
    id: "coconut", 
    title: "Coconut", 
    options: CUSTOMIZE_OPTIONS, 
    menu: "specialty coffees" //picutre w/ coconut cold foam(coconut flakes)
  }, 
  {
    id: "french-toast",
    title: "Maple Cinnamon", 
    options: CUSTOMIZE_OPTIONS, 
    menu: "specialty coffees" //picture w/ maple cinnamon cold foam(cinnamon)
  }, 
  {
    id: "cookie-butter",
    title: "Cookie Butter", 
    options: CUSTOMIZE_OPTIONS, 
    menu: "specialty coffees" //regular picture but smear cookie butter around cup
  }, 
  {
    id:"gingerbread", 
    title: "Gingerbread", 
    options: CUSTOMIZE_OPTIONS, 
    menu: "specialty coffees" //cold foam with gingerbread crumbs?
  },
  {
    id: "salted-caramel", 
    title: "Salted Caramel", 
    options: CUSTOMIZE_OPTIONS, 
    menu: "specialty coffees" // regular picture but smear caramel 

  }, 
  {
    id: "blueberry", 
    title: "Blueberry", 
    options: CUSTOMIZE_OPTIONS, 
    menu: "specialty coffees" //smear blueberry syrup with cold foam 
  },
  { 
    id: "fog-breaker", 
    title: "Fog Breaker", 
    options: CUSTOMIZE_OPTIONS, 
    menu: "specialty coffees" //regular picture
  }
]

export const CLASSIC_COFFEES = [
  {
    id: "latte", 
    title: "Latte", 
    options: CUSTOMIZE_OPTIONS, 
    menu: "classic coffees"
  }, 
  {
    id: "americano", 
    title: "Americano", 
    options: CUSTOMIZE_OPTIONS, 
    menu: "classic coffees"
  }, 
  {
    id: "cappuchino", 
    title: "Cappuchino", 
    options: CUSTOMIZE_OPTIONS,
    menu: "classic coffees"
  }, 
  {
    id: "mocha", 
    title: "Mocha", 
    options: CUSTOMIZE_OPTIONS, 
    menu: "classic coffees"
  }
]

export const OTHER_DRINKS = [
  {
    id: "hot-chocolate", 
    title: "Hot Chocolate",
  }, 
  {
    id: "thai-iced-tea"
  }, 
  {
    id: "chai latte"
  }, 
  {
    
  }
]
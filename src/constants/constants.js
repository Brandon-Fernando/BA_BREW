const ESPRESSO = ["2 shots", "1 shot"];
const TYPE = ["iced", "hot"];
const HOT_DEFAULT = ["hot", "iced"]
const WHIPPED_CREAM = ["none", "yes"]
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

export const LATTE_OPTIONS = [
  { label: "shot options", options: ESPRESSO },
  { label: "type", options: HOT_DEFAULT },
  { label: "dairy", options: DAIRY },
  { label: "cold foam", options: COLD_FOAM }
];

export const CAPPUCCINO_OPTIONS = [
  { label: "shot options", options: ESPRESSO },
  { label: "type", options: ["hot"] },
  { label: "dairy", options: DAIRY }
];

export const MOCHA_OPTIONS = LATTE_OPTIONS;

export const AMERICANO_OPTIONS = [
  { label: "shot options", options: ESPRESSO },
  { label: "type", options: TYPE },
  { label: "splash of milk", options: ["None", ...DAIRY] }
];

export const CUSTOMIZE_OPTIONS = [
  { label: "shot options", options: ESPRESSO }, 
  { label: "type", options: TYPE}, 
  { label: "dairy", options: DAIRY },
  { label: "cold foam", options: COLD_FOAM }
];

export const HOT_CHOCOLATE_OPTIONS = [
  { label: "dairy", options: DAIRY },
  { label: "whipped cream", options: WHIPPED_CREAM}
]

const TIRAMISU_OPTIONS = [
  { label: "shot options", options: ESPRESSO },
  { label: "type", options: ["iced"] },
  { label: "dairy", options: DAIRY },
  { label: "cold foam", options: ["Tiramisu"] }
];

const BLUEBERRY_OPTIONS = CUSTOMIZE_OPTIONS.map(option =>
  option.label === "dairy"
    ? { ...option, options: ["blueberry cereal milk (2%)"] }
    : option
);

const getMatchaOptions = (types = TYPE) => [
  { label: "type", options: types },
  { label: "dairy", options: DAIRY },
  { label: "cold foam", options: COLD_FOAM }
];

export const MATCHA_OPTIONS = getMatchaOptions();
const STRAWBERRY_MATCHA_OPTIONS = getMatchaOptions(["iced"]);

export const SPECIALTY_LATTES = [
  {
    id: "vanilla-latte",
    title: "Vanilla Latte", 
    options: CUSTOMIZE_OPTIONS, 
    type: "espresso",
    imgSrc: "/Drinks/vanilla.png",
    shadowSrc: "/Drinks/vanilla-shadow.png",
    menu: "specialty coffees", //regular picture
  },
  {
    id: "tiramisu-latte", 
    title: "Tiramisu Latte", 
    options: CUSTOMIZE_OPTIONS, 
    options: TIRAMISU_OPTIONS, 
    defaultColdFoam: "Tiramisu", 
    type: "espresso", 
    imgSrc: "/Drinks/tiramisu.png",
    shadowSrc: "/Drinks/tiramisu-shadow.png",
    menu: "specialty coffees"
  },
  {
    id: "cookie-butter",
    title: "Cookie Butter", 
    options: CUSTOMIZE_OPTIONS, 
    defaultColdFoam: "Cookie Butter",
    type: "espresso",
    imgSrc: "/Drinks/cookie-butter.png",
    shadowSrc: "/Drinks/cookie-butter-shadow.png",
    menu: "specialty coffees" //regular picture but smear cookie butter around cup
  }, 
  {
    id: "maple-cinnamon-latte",
    title: "Maple Cinnamon Latte", 
    options: CUSTOMIZE_OPTIONS, 
    defaultColdFoam: "Maple Cinnamon",
    type: "espresso",
    imgSrc: "/Drinks/maple-cinnamon.png",
    shadowSrc: "/Drinks/maple-cinnamon-shadow.png",
    menu: "specialty coffees" //picture w/ maple cinnamon cold foam(cinnamon)
  }, 
  {
    id: "salted-caramel-latte", 
    title: "Salted Caramel Latte", 
    options: CUSTOMIZE_OPTIONS, 
    type: "espresso",
    imgSrc: "/Drinks/salted-caramel.png",
    shadowSrc: "/Drinks/salted-caramel-shadow.png",
    menu: "specialty coffees" 
  }, 
  {
    id:"gingerbread-latte", 
    title: "Gingerbread Latte", 
    options: CUSTOMIZE_OPTIONS, 
    defaultColdFoam: "Gingerbread",
    type: "espresso",
    imgSrc: "/Drinks/gingerbread.png",
    shadowSrc: "/Drinks/gingerbread-shadow.png",
    menu: "specialty coffees"
  },
  {
    id: "blueberry latte", 
    title: "Blueberry Latte", 
    options: CUSTOMIZE_OPTIONS, 
    options: BLUEBERRY_OPTIONS, 
    defaultColdFoam: "Blueberry",
    type: "espresso",
    imgSrc: "/Drinks/blueberry.png",
    shadowSrc: "/Drinks/blueberry-shadow.png",
    menu: "specialty coffees" //smear blueberry syrup with cold foam 
  },
  { 
    id: "teddy-graham-latte", 
    title: "Teddy Graham Latte", 
    defaultColdFoam: "Teddy Graham",
    options: CUSTOMIZE_OPTIONS, 
    type: "espresso",
    imgSrc: "/Drinks/teddy-graham.png",
    shadowSrc: "/Drinks/teddy-graham-shadow.png",
    menu: "specialty coffees" //regular picture
  }, 
  {
    id: "coconut-latte", 
    title: "Coconut Latte", 
    options: CUSTOMIZE_OPTIONS, 
    defaultColdFoam: "Coconut",
    type: "espresso",
    imgSrc: "/Drinks/coconut.png",
    shadowSrc: "/Drinks/coconut-shadow.png",
    menu: "specialty coffees" //picutre w/ coconut cold foam(coconut flakes)
  }, 
  {
    id: "spanish-latte", 
    title: "Spanish Latte", 
    options: CUSTOMIZE_OPTIONS, 
    type: "espresso",
    imgSrc: "/Drinks/spanish.png",
    shadowSrc: "/Drinks/spanish-shadow.png",
    menu: "spcialty coffees"
  }, 
  {
    id: "strawberry-matcha-latte", 
    title: "Strawberry Matcha Latte", 
    options: STRAWBERRY_MATCHA_OPTIONS, 
    type: "matcha", 
    imgSrc: "/Drinks/strawberry-matcha.png",
    shadowSrc: "/Drinks/strawberry-matcha-shadow.png",
    menu: "specialty coffees", 
  },
  {
    id: "coconut-matcha-latte", 
    title: "Coconut Matcha Latte", 
    options: MATCHA_OPTIONS,
    type: "matcha", 
    imgSrc: "/Drinks/coconut-matcha.png",
    shadowSrc: "/Drinks/coconut-matcha-shadow.png",
    menu: "specialty coffees", 
  },
  {
    id: "vanilla-matcha-latte", 
    title: "Vanilla Matcha Latte", 
    options: MATCHA_OPTIONS, 
    type: "matcha", 
    imgSrc: "/Drinks/vanilla-matcha.png",
    shadowSrc: "/Drinks/vanilla-matcha-shadow.png",
    menu: "specialty coffees", 
  },
]


export const CLASSIC_COFFEES = [
  {
    id: "latte", 
    title: "Latte", 
    options: LATTE_OPTIONS, 
    menu: "classic coffees", 
    imgSrc: "/Drinks/latte.png"
  }, 
  {
    id: "cappuccino", 
    title: "Cappuccino", 
    options: CAPPUCCINO_OPTIONS,
    menu: "classic coffees", 
    imgSrc: "/Drinks/cappuccino.png"
  }, 
  {
    id: "mocha", 
    title: "Mocha", 
    options: MOCHA_OPTIONS, 
    menu: "classic coffees",
    imgSrc: "/Drinks/mocha.png"
  },
  {
    id: "americano", 
    title: "Americano", 
    options: CUSTOMIZE_OPTIONS, 
    menu: "classic coffees", 
    imgSrc: "/Drinks/americano.png"
  }
]

export const OTHER_DRINKS = [
  {
    id: "hot-chocolate", 
    title: "Hot Chocolate",
    options: HOT_CHOCOLATE_OPTIONS, 
    menu: "other drinks", 
    imgSrc: "/Drinks/hot-chocolate.png"
  }, 
]


{/* 

VANILLA 
  - 1.5 tbs vanilla bean syrup
  - 1 tbs vanilla bean creamer 
  - CUSTOMIZATION
    - regular
  
TIRAMISU 
  - 1.5 tbs vanilla bean syrup
  - chocolate sauce drizzle around cup
  - cold foam 
    - marscapone (big scoop)
    - heavy cream / milk 
    - 1 tbs vanilla bean syrup 
    - cocao powder

COOKIE BUTTER 
  - smear cookie butter around cup
  - 2 tbs cookie butter (melted)
  - 1 scoop brown sugar
  - cold foam 
    - cookie butter creamer 1 tbs 
    - heavy cream / milk

MAPLE CINNAMON 
  - 1.5 tbs maple syrup 
  - couple taps of cinnamon 
  - cold foam 
    - 1 tbs maple syrup
    - cinnamon 
    - heavy cream / milk 

SALTED CARAMEL 
  - 1.5 tbs salted caramel syrup 
  - drizzle caramel around cup 
  - cold foam 
    - 1 tbs salted caramel sryup
    - heavy cream / milk 

  GINGERBREAD 
  - 1.5 tbs gingerbread syrup
  - cold foam 
    - 1 tbs gingerbread syrup
    - heavy cream / milk 
    - gingerbread crumble 

BLUEBERRY 
  - 1 tbs blueberry syrup
  - blueberry cereal milk 
  - cold foam 
    - blueberry syrup
    - heavy cream / milk 
    
TEDDY GRAHAM 
  - 1 tbs vanilla bean syrup
  - 3 to 4 swirls of honey
  - cinnamon 
  - cold foam 
    - 1 tbs vanilla 
    - 2 swirls of honey
    - graham cracker crumbs 

COCONUT 
  - 1.5 tbs coconut syrup
  - cold foam 
    - 1 tbs coconut syrup
    - coconut shreds

SPANISH 
  - 2 tbs condensed milk 

STRAWBERRY MATCHA 
  - 2 tbs strawberry syrup
  - 1 tbs vanilla syrup

COCONUT MATCHA 
  - 1 tbs coconut syrup

VANILLA 
  - 1 tbs vanilla syrup


*/}
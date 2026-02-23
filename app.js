// ============================================================
//  SmartFridge Chef — app.js
// ============================================================

// ── State ────────────────────────────────────────────────────
const state = {
  ingredients: [],
  recipes: [],
  savedRecipes: JSON.parse(localStorage.getItem('sfc_saved') || '[]'),
  currentRecipe: null,
  capturedImage: null,
  cameraStream: null,
  useFrontCamera: false,
  currentServings: 2,
  baseServings: 2,
  activeCategory: 'all',
  darkMode: localStorage.getItem('sfc_dark') === 'true',
};

// ── Ingredient Database ──────────────────────────────────────
const INGREDIENT_DB = [
  {name:'Eggs',emoji:'🥚'},{name:'Milk',emoji:'🥛'},{name:'Butter',emoji:'🧈'},
  {name:'Cheese',emoji:'🧀'},{name:'Yogurt',emoji:'🫙'},{name:'Cream',emoji:'🥛'},
  {name:'Chicken',emoji:'🍗'},{name:'Beef',emoji:'🥩'},{name:'Pork',emoji:'🥓'},
  {name:'Salmon',emoji:'🐟'},{name:'Tuna',emoji:'🐡'},{name:'Shrimp',emoji:'🍤'},
  {name:'Tomatoes',emoji:'🍅'},{name:'Onions',emoji:'🧅'},{name:'Garlic',emoji:'🧄'},
  {name:'Potatoes',emoji:'🥔'},{name:'Carrots',emoji:'🥕'},{name:'Broccoli',emoji:'🥦'},
  {name:'Spinach',emoji:'🥬'},{name:'Lettuce',emoji:'🥗'},{name:'Bell Peppers',emoji:'🫑'},
  {name:'Mushrooms',emoji:'🍄'},{name:'Cucumber',emoji:'🥒'},{name:'Zucchini',emoji:'🥒'},
  {name:'Corn',emoji:'🌽'},{name:'Avocado',emoji:'🥑'},{name:'Lemon',emoji:'🍋'},
  {name:'Lime',emoji:'🟢'},{name:'Apple',emoji:'🍎'},{name:'Banana',emoji:'🍌'},
  {name:'Strawberries',emoji:'🍓'},{name:'Blueberries',emoji:'🫐'},{name:'Grapes',emoji:'🍇'},
  {name:'Orange',emoji:'🍊'},{name:'Pineapple',emoji:'🍍'},{name:'Mango',emoji:'🥭'},
  {name:'Bread',emoji:'🍞'},{name:'Rice',emoji:'🍚'},{name:'Pasta',emoji:'🍝'},
  {name:'Flour',emoji:'🌾'},{name:'Sugar',emoji:'🍬'},{name:'Salt',emoji:'🧂'},
  {name:'Olive Oil',emoji:'🫙'},{name:'Soy Sauce',emoji:'🍶'},{name:'Honey',emoji:'🍯'},
  {name:'Ketchup',emoji:'🍅'},{name:'Mustard',emoji:'🟡'},{name:'Mayonnaise',emoji:'🫙'},
  {name:'Cream Cheese',emoji:'🧀'},{name:'Bacon',emoji:'🥓'},{name:'Ham',emoji:'🍖'},
  {name:'Turkey',emoji:'🦃'},{name:'Tofu',emoji:'⬜'},{name:'Beans',emoji:'🫘'},
  {name:'Chickpeas',emoji:'🟡'},{name:'Lentils',emoji:'🟤'},{name:'Almonds',emoji:'🌰'},
  {name:'Walnuts',emoji:'🌰'},{name:'Peanut Butter',emoji:'🥜'},{name:'Oats',emoji:'🌾'},
  {name:'Coconut Milk',emoji:'🥥'},{name:'Leeks',emoji:'🌿'},{name:'Celery',emoji:'🥬'},
  {name:'Sweet Potato',emoji:'🍠'},{name:'Asparagus',emoji:'🌿'},{name:'Cauliflower',emoji:'🥦'},
  {name:'Eggplant',emoji:'🍆'},{name:'Jalapeños',emoji:'🌶️'},{name:'Chili Peppers',emoji:'🌶️'},
  {name:'Ginger',emoji:'🫚'},{name:'Basil',emoji:'🌿'},{name:'Parsley',emoji:'🌿'},
  {name:'Cilantro',emoji:'🌿'},{name:'Oregano',emoji:'🌿'},{name:'Thyme',emoji:'🌿'},
  {name:'Rosemary',emoji:'🌿'},{name:'Cumin',emoji:'🟤'},{name:'Paprika',emoji:'🔴'},
  {name:'Turmeric',emoji:'🟡'},{name:'Black Pepper',emoji:'⚫'},{name:'Vanilla',emoji:'🍦'},
  {name:'Baking Soda',emoji:'⬜'},{name:'Baking Powder',emoji:'⬜'},{name:'Cinnamon',emoji:'🟤'},
  {name:'Chocolate',emoji:'🍫'},{name:'Cocoa Powder',emoji:'🟤'},{name:'Maple Syrup',emoji:'🍁'},
];

// ── Recipe Templates ─────────────────────────────────────────
const RECIPE_TEMPLATES = [
  {
    name:'Fluffy Scrambled Eggs',category:'Breakfast',time:'10 min',difficulty:'Easy',emoji:'🍳',
    needs:['Eggs','Butter','Milk'],
    optional:['Cheese','Chives','Salt','Black Pepper'],
    ingredients:[
      {name:'Eggs',qty:'3 large'},{name:'Butter',qty:'1 tbsp'},{name:'Milk',qty:'2 tbsp'},
      {name:'Salt',qty:'¼ tsp'},{name:'Black Pepper',qty:'pinch'}
    ],
    instructions:[
      'Crack eggs into a bowl and add milk, salt, and pepper.',
      'Whisk until the mixture is smooth and slightly frothy.',
      'Melt butter in a non-stick pan over medium-low heat.',
      'Pour in egg mixture and let it begin to set on the bottom.',
      'Gently fold with a spatula, pulling eggs from the edges.',
      'Remove from heat while still slightly wet — residual heat will finish cooking.',
      'Serve immediately on warm plate.'
    ],
    nutrition:{calories:220,protein:18,carbs:3,fats:16}
  },
  {
    name:'Avocado Toast',category:'Breakfast',time:'8 min',difficulty:'Easy',emoji:'🥑',
    needs:['Avocado','Bread'],
    optional:['Eggs','Lemon','Salt','Tomatoes'],
    ingredients:[
      {name:'Bread',qty:'2 slices'},{name:'Avocado',qty:'1 ripe'},
      {name:'Lemon juice',qty:'1 tsp'},{name:'Salt',qty:'¼ tsp'},{name:'Red pepper flakes',qty:'pinch'}
    ],
    instructions:[
      'Toast bread slices to your desired crispness.',
      'Cut avocado in half, remove pit, and scoop flesh into a bowl.',
      'Add lemon juice and salt, mash to preferred consistency.',
      'Spread avocado mixture generously on toasted bread.',
      'Top with red pepper flakes and serve immediately.'
    ],
    nutrition:{calories:280,protein:7,carbs:30,fats:17}
  },
  {
    name:'Banana Pancakes',category:'Breakfast',time:'20 min',difficulty:'Easy',emoji:'🥞',
    needs:['Banana','Eggs','Flour'],
    optional:['Milk','Butter','Honey','Maple Syrup'],
    ingredients:[
      {name:'Ripe banana',qty:'1 large'},{name:'Eggs',qty:'2 large'},
      {name:'Flour',qty:'½ cup'},{name:'Milk',qty:'¼ cup'},{name:'Baking powder',qty:'½ tsp'},
      {name:'Butter',qty:'for cooking'}
    ],
    instructions:[
      'Mash banana in a large bowl until smooth.',
      'Beat in eggs and milk until well combined.',
      'Sift in flour and baking powder, stir gently until just combined.',
      'Heat butter in a skillet over medium heat.',
      'Pour ¼ cup batter per pancake, cook until bubbles form (2-3 min).',
      'Flip and cook another 1-2 minutes until golden.',
      'Serve with maple syrup or fresh fruit.'
    ],
    nutrition:{calories:195,protein:8,carbs:32,fats:6}
  },
  {
    name:'Greek Salad',category:'Lunch',time:'15 min',difficulty:'Easy',emoji:'🥗',
    needs:['Tomatoes','Cucumber','Cheese'],
    optional:['Onions','Bell Peppers','Olive Oil','Lemon'],
    ingredients:[
      {name:'Cherry tomatoes',qty:'200g'},{name:'Cucumber',qty:'1 medium'},
      {name:'Feta cheese',qty:'100g'},{name:'Red onion',qty:'¼ cup'},
      {name:'Olive oil',qty:'3 tbsp'},{name:'Lemon juice',qty:'2 tbsp'},
      {name:'Oregano',qty:'1 tsp'},{name:'Salt',qty:'to taste'}
    ],
    instructions:[
      'Halve cherry tomatoes and slice cucumber into half-moons.',
      'Thinly slice red onion and cut feta into chunks.',
      'Combine all vegetables in a large bowl.',
      'Crumble feta cheese over the top.',
      'Drizzle with olive oil and lemon juice.',
      'Season with oregano, salt, and pepper.',
      'Toss gently and serve immediately.'
    ],
    nutrition:{calories:240,protein:9,carbs:12,fats:18}
  },
  {
    name:'Chicken Stir-Fry',category:'Dinner',time:'25 min',difficulty:'Medium',emoji:'🍜',
    needs:['Chicken','Bell Peppers','Onions','Soy Sauce'],
    optional:['Garlic','Ginger','Broccoli','Mushrooms','Rice'],
    ingredients:[
      {name:'Chicken breast',qty:'400g, sliced'},{name:'Bell peppers',qty:'2, sliced'},
      {name:'Onion',qty:'1 medium'},{name:'Soy sauce',qty:'3 tbsp'},
      {name:'Garlic',qty:'3 cloves'},{name:'Ginger',qty:'1 tbsp'},
      {name:'Olive oil',qty:'2 tbsp'},{name:'Sesame oil',qty:'1 tsp'}
    ],
    instructions:[
      'Slice chicken into thin strips and marinate in 1 tbsp soy sauce for 10 minutes.',
      'Mince garlic and grate ginger.',
      'Heat oil in a wok or large pan over high heat.',
      'Add chicken, stir-fry for 5-6 minutes until cooked through.',
      'Add garlic and ginger, cook 1 minute until fragrant.',
      'Add vegetables and remaining soy sauce.',
      'Stir-fry for 3-4 minutes until vegetables are tender-crisp.',
      'Finish with sesame oil and serve over rice.'
    ],
    nutrition:{calories:350,protein:38,carbs:14,fats:15}
  },
  {
    name:'Pasta Carbonara',category:'Dinner',time:'30 min',difficulty:'Medium',emoji:'🍝',
    needs:['Pasta','Eggs','Bacon','Cheese'],
    optional:['Garlic','Black Pepper','Parsley'],
    ingredients:[
      {name:'Spaghetti',qty:'320g'},{name:'Bacon or pancetta',qty:'150g'},
      {name:'Eggs',qty:'3 large + 2 yolks'},{name:'Parmesan',qty:'80g, grated'},
      {name:'Garlic',qty:'2 cloves'},{name:'Black pepper',qty:'2 tsp, freshly ground'},
      {name:'Salt',qty:'for pasta water'}
    ],
    instructions:[
      'Cook pasta in heavily salted boiling water until al dente.',
      'Meanwhile, cook bacon in a large skillet until crispy. Set aside.',
      'Whisk eggs, extra yolks, and parmesan in a bowl. Season with pepper.',
      'Reserve 1 cup pasta water before draining.',
      'Add hot pasta to bacon pan (heat OFF), toss to coat in fat.',
      'Pour egg mixture over pasta, tossing rapidly.',
      'Add pasta water gradually to achieve creamy consistency.',
      'Serve immediately with extra parmesan and black pepper.'
    ],
    nutrition:{calories:520,protein:28,carbs:55,fats:22}
  },
  {
    name:'Beef Tacos',category:'Dinner',time:'25 min',difficulty:'Easy',emoji:'🌮',
    needs:['Beef','Onions','Garlic','Tomatoes'],
    optional:['Bell Peppers','Cheese','Lettuce','Lime','Jalapeños'],
    ingredients:[
      {name:'Ground beef',qty:'500g'},{name:'Onion',qty:'1 medium'},
      {name:'Garlic',qty:'3 cloves'},{name:'Cumin',qty:'2 tsp'},
      {name:'Paprika',qty:'1 tsp'},{name:'Chili powder',qty:'1 tsp'},
      {name:'Taco shells',qty:'8'},{name:'Tomatoes',qty:'2, diced'}
    ],
    instructions:[
      'Heat oil in a large skillet over medium-high heat.',
      'Add diced onion and cook for 3 minutes until softened.',
      'Add minced garlic and cook 1 minute.',
      'Add ground beef, break apart and cook until browned.',
      'Stir in cumin, paprika, chili powder, salt, and pepper.',
      'Add a splash of water and simmer 5 minutes.',
      'Warm taco shells per package instructions.',
      'Fill shells with beef mixture and desired toppings.'
    ],
    nutrition:{calories:440,protein:30,carbs:28,fats:24}
  },
  {
    name:'Mushroom Omelette',category:'Breakfast',time:'12 min',difficulty:'Easy',emoji:'🍳',
    needs:['Eggs','Mushrooms','Butter'],
    optional:['Cheese','Onions','Spinach','Garlic'],
    ingredients:[
      {name:'Eggs',qty:'3 large'},{name:'Mushrooms',qty:'100g, sliced'},
      {name:'Butter',qty:'2 tbsp'},{name:'Cheese',qty:'30g, grated'},
      {name:'Salt & pepper',qty:'to taste'},{name:'Fresh chives',qty:'for garnish'}
    ],
    instructions:[
      'Whisk eggs with salt and pepper until smooth.',
      'In an omelette pan, melt 1 tbsp butter over medium-high heat.',
      'Sauté mushrooms until golden, about 4 minutes. Remove.',
      'In same pan, melt remaining butter over medium heat.',
      'Pour in eggs and let set on the bottom for 30 seconds.',
      'Using a spatula, fold edges toward center as they cook.',
      'Add mushrooms and cheese to one half.',
      'Fold omelette in half, slide onto plate, garnish and serve.'
    ],
    nutrition:{calories:290,protein:22,carbs:4,fats:22}
  },
  {
    name:'Tuna Salad Wrap',category:'Lunch',time:'10 min',difficulty:'Easy',emoji:'🫔',
    needs:['Tuna','Mayonnaise','Lettuce'],
    optional:['Cucumber','Onions','Lemon','Mustard'],
    ingredients:[
      {name:'Canned tuna',qty:'185g, drained'},{name:'Mayonnaise',qty:'2 tbsp'},
      {name:'Mustard',qty:'1 tsp'},{name:'Celery',qty:'1 stalk, diced'},
      {name:'Red onion',qty:'2 tbsp, minced'},{name:'Lemon juice',qty:'1 tsp'},
      {name:'Flour tortillas',qty:'2 large'},{name:'Lettuce',qty:'handful'}
    ],
    instructions:[
      'Drain canned tuna well and flake into a bowl.',
      'Mix with mayonnaise, mustard, celery, red onion, and lemon juice.',
      'Season with salt and black pepper to taste.',
      'Warm tortillas slightly in a dry pan or microwave.',
      'Lay lettuce leaves down the center of each tortilla.',
      'Spoon tuna mixture over lettuce.',
      'Roll tightly, tucking in the sides, and cut in half on the diagonal.'
    ],
    nutrition:{calories:380,protein:28,carbs:35,fats:15}
  },
  {
    name:'Garlic Butter Shrimp',category:'Dinner',time:'15 min',difficulty:'Easy',emoji:'🍤',
    needs:['Shrimp','Garlic','Butter'],
    optional:['Lemon','Parsley','Pasta','Olive Oil'],
    ingredients:[
      {name:'Large shrimp',qty:'400g, peeled'},{name:'Butter',qty:'4 tbsp'},
      {name:'Garlic',qty:'5 cloves, minced'},{name:'Lemon juice',qty:'2 tbsp'},
      {name:'Parsley',qty:'¼ cup, chopped'},{name:'Red pepper flakes',qty:'¼ tsp'},
      {name:'Salt & pepper',qty:'to taste'}
    ],
    instructions:[
      'Pat shrimp dry with paper towels and season with salt and pepper.',
      'Melt 2 tbsp butter in a large skillet over medium-high heat.',
      'Add shrimp in a single layer, cook 1-2 minutes per side until pink.',
      'Remove shrimp and set aside.',
      'Reduce heat to medium, add remaining butter and garlic.',
      'Cook garlic 60 seconds until fragrant (do not burn).',
      'Add lemon juice and red pepper flakes, stir.',
      'Return shrimp, toss to coat, garnish with parsley and serve.'
    ],
    nutrition:{calories:265,protein:35,carbs:3,fats:14}
  },
  {
    name:'Banana Oat Smoothie',category:'Breakfast',time:'5 min',difficulty:'Easy',emoji:'🥤',
    needs:['Banana','Oats','Milk'],
    optional:['Honey','Peanut Butter','Yogurt','Blueberries'],
    ingredients:[
      {name:'Banana',qty:'1 frozen'},{name:'Rolled oats',qty:'¼ cup'},
      {name:'Milk',qty:'1 cup'},{name:'Honey',qty:'1 tbsp'},
      {name:'Peanut butter',qty:'1 tbsp'},{name:'Ice',qty:'handful'}
    ],
    instructions:[
      'Add all ingredients to a blender.',
      'Blend on high speed for 60 seconds until completely smooth.',
      'Taste and adjust sweetness with more honey if desired.',
      'Pour into a glass and serve immediately.',
      'Optional: top with a sprinkle of oats or chia seeds.'
    ],
    nutrition:{calories:310,protein:12,carbs:48,fats:9}
  },
  {
    name:'Vegetable Fried Rice',category:'Dinner',time:'20 min',difficulty:'Easy',emoji:'🍚',
    needs:['Rice','Eggs','Onions','Garlic','Soy Sauce'],
    optional:['Carrots','Bell Peppers','Corn','Peas','Mushrooms'],
    ingredients:[
      {name:'Cooked rice',qty:'2 cups (day-old)'},{name:'Eggs',qty:'2 large'},
      {name:'Onion',qty:'1 medium, diced'},{name:'Garlic',qty:'3 cloves'},
      {name:'Mixed vegetables',qty:'1 cup'},{name:'Soy sauce',qty:'3 tbsp'},
      {name:'Sesame oil',qty:'1 tsp'},{name:'Vegetable oil',qty:'2 tbsp'}
    ],
    instructions:[
      'Heat oil in a wok or large pan over high heat until smoking.',
      'Add onion and garlic, stir-fry for 2 minutes.',
      'Push to the side, scramble eggs in the pan until just set.',
      'Add vegetables and stir-fry for 2-3 minutes.',
      'Add rice, breaking up any clumps.',
      'Pour soy sauce over everything and mix well.',
      'Cook for 3-4 minutes, stirring frequently until heated through.',
      'Drizzle with sesame oil and serve hot.'
    ],
    nutrition:{calories:390,protein:14,carbs:58,fats:12}
  },
  {
    name:'Honey Garlic Chicken',category:'Dinner',time:'35 min',difficulty:'Medium',emoji:'🍗',
    needs:['Chicken','Garlic','Honey','Soy Sauce'],
    optional:['Lemon','Ginger','Butter','Olive Oil'],
    ingredients:[
      {name:'Chicken thighs',qty:'4 pieces'},{name:'Garlic',qty:'5 cloves, minced'},
      {name:'Honey',qty:'4 tbsp'},{name:'Soy sauce',qty:'2 tbsp'},
      {name:'Lemon juice',qty:'1 tbsp'},{name:'Olive oil',qty:'2 tbsp'},
      {name:'Sesame seeds',qty:'for garnish'}
    ],
    instructions:[
      'Mix honey, soy sauce, minced garlic, and lemon juice into a marinade.',
      'Score chicken thighs and coat with half the marinade. Marinate 20 min.',
      'Preheat pan over medium-high heat with olive oil.',
      'Sear chicken skin-side down for 5-6 minutes until golden.',
      'Flip, pour remaining marinade over chicken.',
      'Cover and cook for 15-20 minutes until cooked through.',
      'Baste with pan juices every 5 minutes.',
      'Garnish with sesame seeds and serve.'
    ],
    nutrition:{calories:420,protein:40,carbs:22,fats:18}
  },
  {
    name:'Caprese Salad',category:'Lunch',time:'10 min',difficulty:'Easy',emoji:'🍅',
    needs:['Tomatoes','Cheese'],
    optional:['Basil','Olive Oil','Lemon','Salt'],
    ingredients:[
      {name:'Tomatoes',qty:'3 large, sliced'},{name:'Fresh mozzarella',qty:'200g, sliced'},
      {name:'Fresh basil',qty:'handful'},{name:'Olive oil',qty:'3 tbsp'},
      {name:'Balsamic vinegar',qty:'1 tbsp'},{name:'Salt & pepper',qty:'to taste'}
    ],
    instructions:[
      'Slice tomatoes and mozzarella into equal ¼-inch rounds.',
      'Arrange alternating slices on a serving platter.',
      'Tuck fresh basil leaves between slices.',
      'Drizzle generously with olive oil.',
      'Add a drizzle of balsamic vinegar.',
      'Season with flaky sea salt and freshly cracked pepper.',
      'Serve immediately at room temperature.'
    ],
    nutrition:{calories:280,protein:16,carbs:8,fats:22}
  },
  {
    name:'Chocolate Banana Mousse',category:'Desserts',time:'15 min',difficulty:'Easy',emoji:'🍫',
    needs:['Banana','Chocolate','Cream'],
    optional:['Honey','Vanilla','Cocoa Powder'],
    ingredients:[
      {name:'Ripe bananas',qty:'2 large'},{name:'Dark chocolate',qty:'100g'},
      {name:'Heavy cream',qty:'200ml'},{name:'Honey',qty:'2 tbsp'},
      {name:'Vanilla extract',qty:'1 tsp'},{name:'Cocoa powder',qty:'for dusting'}
    ],
    instructions:[
      'Melt chocolate in a double boiler or microwave in 30-second intervals.',
      'Let chocolate cool slightly.',
      'Whip heavy cream with vanilla until soft peaks form.',
      'Blend bananas until completely smooth.',
      'Mix melted chocolate with bananas and honey.',
      'Gently fold whipped cream into chocolate banana mixture.',
      'Divide into glasses and refrigerate at least 1 hour.',
      'Dust with cocoa powder before serving.'
    ],
    nutrition:{calories:340,protein:4,carbs:38,fats:20}
  },
  {
    name:'Peanut Butter Snack Balls',category:'Snacks',time:'15 min',difficulty:'Easy',emoji:'🥜',
    needs:['Peanut Butter','Oats','Honey'],
    optional:['Chocolate','Vanilla','Coconut'],
    ingredients:[
      {name:'Rolled oats',qty:'1 cup'},{name:'Peanut butter',qty:'½ cup'},
      {name:'Honey',qty:'3 tbsp'},{name:'Mini chocolate chips',qty:'¼ cup'},
      {name:'Vanilla extract',qty:'½ tsp'},{name:'Flax seeds',qty:'2 tbsp (optional)'}
    ],
    instructions:[
      'Mix all ingredients in a large bowl until well combined.',
      'Chill dough in refrigerator for 30 minutes for easier rolling.',
      'Once chilled, roll heaped tablespoons into balls.',
      'Place balls on a lined baking sheet.',
      'Refrigerate for at least 1 hour to set.',
      'Store in an airtight container in fridge up to 1 week.',
      'Enjoy straight from the fridge!'
    ],
    nutrition:{calories:130,protein:5,carbs:14,fats:7}
  },
  {
    name:'Salmon with Lemon Butter',category:'Dinner',time:'20 min',difficulty:'Easy',emoji:'🐟',
    needs:['Salmon','Butter','Lemon','Garlic'],
    optional:['Parsley','Capers','Dill','Asparagus'],
    ingredients:[
      {name:'Salmon fillets',qty:'2 (150g each)'},{name:'Butter',qty:'3 tbsp'},
      {name:'Garlic',qty:'3 cloves, minced'},{name:'Lemon',qty:'1, zested & juiced'},
      {name:'Capers',qty:'1 tbsp'},{name:'Dill or parsley',qty:'2 tbsp'},
      {name:'Salt & pepper',qty:'to taste'},{name:'Olive oil',qty:'1 tbsp'}
    ],
    instructions:[
      'Pat salmon dry and season generously with salt and pepper.',
      'Heat olive oil in an oven-safe pan over medium-high heat.',
      'Place salmon skin-side up, sear 3-4 minutes until golden.',
      'Flip salmon, reduce heat to medium.',
      'Add butter, garlic, and capers to the pan.',
      'Baste salmon continuously with melted butter for 3-4 minutes.',
      'Add lemon juice and zest, cook 1 more minute.',
      'Rest for 2 minutes, then serve with fresh dill.'
    ],
    nutrition:{calories:380,protein:36,carbs:4,fats:24}
  },
  {
    name:'Strawberry Yogurt Parfait',category:'Breakfast',time:'8 min',difficulty:'Easy',emoji:'🍓',
    needs:['Yogurt','Strawberries'],
    optional:['Honey','Oats','Blueberries','Granola'],
    ingredients:[
      {name:'Greek yogurt',qty:'1 cup'},{name:'Strawberries',qty:'1 cup, sliced'},
      {name:'Granola or oats',qty:'¼ cup'},{name:'Honey',qty:'1 tbsp'},
      {name:'Vanilla extract',qty:'½ tsp'},{name:'Mint',qty:'for garnish'}
    ],
    instructions:[
      'Mix vanilla into Greek yogurt.',
      'Hull and slice fresh strawberries.',
      'In a tall glass or bowl, add half the yogurt.',
      'Layer half the strawberries on top.',
      'Add half the granola.',
      'Repeat layers with remaining ingredients.',
      'Drizzle with honey and garnish with mint.',
      'Serve immediately or refrigerate up to 4 hours.'
    ],
    nutrition:{calories:220,protein:14,carbs:32,fats:4}
  },
  {
    name:'Tomato Basil Soup',category:'Lunch',time:'30 min',difficulty:'Easy',emoji:'🍲',
    needs:['Tomatoes','Garlic','Onions'],
    optional:['Basil','Cream','Butter','Cheese'],
    ingredients:[
      {name:'Tomatoes',qty:'800g, chopped'},{name:'Onion',qty:'1 large'},
      {name:'Garlic',qty:'4 cloves'},{name:'Vegetable broth',qty:'500ml'},
      {name:'Heavy cream',qty:'100ml'},{name:'Fresh basil',qty:'handful'},
      {name:'Olive oil',qty:'2 tbsp'},{name:'Sugar',qty:'1 tsp'}
    ],
    instructions:[
      'Heat olive oil in a large pot over medium heat.',
      'Sauté onion for 5 minutes until softened.',
      'Add garlic, cook 1 minute until fragrant.',
      'Add tomatoes and cook for 10 minutes, breaking them down.',
      'Pour in vegetable broth and bring to a simmer.',
      'Cook for 15 minutes then blend until smooth.',
      'Stir in cream, fresh basil, sugar, salt, and pepper.',
      'Serve with crusty bread and a swirl of cream.'
    ],
    nutrition:{calories:185,protein:4,carbs:18,fats:11}
  },
  {
    name:'Apple Cinnamon Oatmeal',category:'Breakfast',time:'12 min',difficulty:'Easy',emoji:'🍎',
    needs:['Oats','Apple','Milk'],
    optional:['Cinnamon','Honey','Butter','Maple Syrup'],
    ingredients:[
      {name:'Rolled oats',qty:'1 cup'},{name:'Milk or water',qty:'2 cups'},
      {name:'Apple',qty:'1 medium, diced'},{name:'Cinnamon',qty:'1 tsp'},
      {name:'Honey or maple syrup',qty:'2 tbsp'},{name:'Butter',qty:'1 tsp'},
      {name:'Pinch of salt',qty:''}
    ],
    instructions:[
      'Combine oats, milk, and salt in a small saucepan.',
      'Bring to a gentle boil over medium heat, stirring occasionally.',
      'Add diced apple and cinnamon, reduce to low heat.',
      'Cook for 5 minutes, stirring frequently until oats are creamy.',
      'Remove from heat and stir in butter.',
      'Spoon into a bowl, drizzle with honey.',
      'Top with extra apple slices and a sprinkle of cinnamon.'
    ],
    nutrition:{calories:295,protein:9,carbs:52,fats:6}
  }
];

// ── Simulated AI ingredient detection ───────────────────────
function simulateAIDetection() {
  const possibleItems = [
    {name:'Eggs',emoji:'🥚',qty:'6 large'},
    {name:'Milk',emoji:'🥛',qty:'1 liter'},
    {name:'Butter',emoji:'🧈',qty:'250g'},
    {name:'Cheese',emoji:'🧀',qty:'200g block'},
    {name:'Chicken',emoji:'🍗',qty:'~600g'},
    {name:'Tomatoes',emoji:'🍅',qty:'4 medium'},
    {name:'Onions',emoji:'🧅',qty:'3 large'},
    {name:'Garlic',emoji:'🧄',qty:'1 bulb'},
    {name:'Carrots',emoji:'🥕',qty:'5 medium'},
    {name:'Bell Peppers',emoji:'🫑',qty:'2 mixed'},
    {name:'Spinach',emoji:'🥬',qty:'1 bag'},
    {name:'Yogurt',emoji:'🫙',qty:'500g'},
    {name:'Mushrooms',emoji:'🍄',qty:'200g'},
    {name:'Leftovers',emoji:'🍱',qty:'~2 containers'},
    {name:'Bacon',emoji:'🥓',qty:'200g pack'},
    {name:'Avocado',emoji:'🥑',qty:'2 ripe'},
    {name:'Lemon',emoji:'🍋',qty:'3 lemons'},
  ];
  const count = 6 + Math.floor(Math.random() * 6);
  const shuffled = possibleItems.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

// ── Utility ──────────────────────────────────────────────────
function showScreen(id, animate = true) {
  const all = document.querySelectorAll('.screen');
  const prev = document.querySelector('.screen.active');
  const next = document.getElementById(id);

  if (prev && animate) {
    prev.classList.add('slide-out');
    setTimeout(() => prev.classList.remove('slide-out', 'active'), 350);
  } else if (prev) {
    prev.classList.remove('active');
  }

  setTimeout(() => {
    next.classList.add('active');
    next.scrollTop = 0;
  }, animate ? 50 : 0);
}

function showToast(msg, duration = 2500) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), duration);
}

function getEmojiForIngredient(name) {
  const found = INGREDIENT_DB.find(i => i.name.toLowerCase() === name.toLowerCase());
  return found ? found.emoji : '🥘';
}

function savePantry() {
  localStorage.setItem('sfc_pantry', JSON.stringify(state.ingredients));
}

function loadPantry() {
  const stored = localStorage.getItem('sfc_pantry');
  if (stored) {
    state.ingredients = JSON.parse(stored);
    updatePantryPreview();
  }
}

function updatePantryPreview() {
  const preview = document.getElementById('pantry-preview');
  const chips = document.getElementById('pantry-chips');
  if (state.ingredients.length > 0) {
    preview.style.display = 'block';
    chips.innerHTML = state.ingredients.slice(0, 8).map(i =>
      `<span class="chip">${i.emoji} ${i.name}</span>`
    ).join('') + (state.ingredients.length > 8 ? `<span class="chip">+${state.ingredients.length - 8} more</span>` : '');
  } else {
    preview.style.display = 'none';
  }
}

// ── Dark Mode ─────────────────────────────────────────────────
function applyDarkMode() {
  document.body.classList.toggle('dark-mode', state.darkMode);
  const icon = document.querySelector('#dark-mode-toggle i');
  if (icon) icon.className = state.darkMode ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
}

document.getElementById('dark-mode-toggle').addEventListener('click', () => {
  state.darkMode = !state.darkMode;
  localStorage.setItem('sfc_dark', state.darkMode);
  applyDarkMode();
  showToast(state.darkMode ? '🌙 Dark mode on' : '☀️ Light mode on');
});

// ── Splash → Home ────────────────────────────────────────────
setTimeout(() => {
  document.getElementById('splash-screen').classList.remove('active');
  document.getElementById('splash-screen').style.transform = 'scale(1.05)';
  document.getElementById('splash-screen').style.opacity = '0';
  setTimeout(() => {
    document.getElementById('splash-screen').style.display = 'none';
    showScreen('home-screen', false);
    document.getElementById('home-screen').style.transform = 'none';
  }, 400);
}, 2200);

// ── Home Buttons ─────────────────────────────────────────────
document.getElementById('scan-fridge-btn').addEventListener('click', () => {
  showScreen('camera-screen');
  startCamera();
});

document.getElementById('manual-entry-btn').addEventListener('click', () => {
  state.ingredients = [];
  showScreen('ingredient-screen');
  renderIngredientList();
  document.getElementById('ingredient-photo-thumb').innerHTML = '';
});

document.getElementById('edit-pantry-btn').addEventListener('click', () => {
  showScreen('ingredient-screen');
  renderIngredientList();
  document.getElementById('ingredient-photo-thumb').innerHTML = '';
});

document.getElementById('find-recipes-home-btn').addEventListener('click', () => {
  showScreen('recipes-screen');
  generateRecipes();
});

document.getElementById('saved-recipes-btn').addEventListener('click', () => {
  showScreen('saved-screen');
  renderSavedRecipes();
});

// ── Camera ───────────────────────────────────────────────────
async function startCamera() {
  try {
    if (state.cameraStream) {
      state.cameraStream.getTracks().forEach(t => t.stop());
    }
    const constraints = {
      video: {
        facingMode: state.useFrontCamera ? 'user' : { ideal: 'environment' },
        width: { ideal: 1280 }, height: { ideal: 720 }
      }
    };
    state.cameraStream = await navigator.mediaDevices.getUserMedia(constraints);
    const video = document.getElementById('camera-video');
    video.srcObject = state.cameraStream;
    video.style.display = 'block';
    document.getElementById('camera-preview-container').style.display = 'none';
    document.getElementById('camera-controls').style.display = 'flex';
    document.getElementById('camera-review-controls').style.display = 'none';
    document.querySelector('.camera-overlay').style.display = 'flex';
  } catch (err) {
    console.warn('Camera error:', err);
    showToast('Camera not available — use gallery instead');
    document.querySelector('.gallery-btn').click();
  }
}

function stopCamera() {
  if (state.cameraStream) {
    state.cameraStream.getTracks().forEach(t => t.stop());
    state.cameraStream = null;
  }
}

document.getElementById('camera-back-btn').addEventListener('click', () => {
  stopCamera();
  showScreen('home-screen');
});

document.getElementById('flip-camera-btn').addEventListener('click', () => {
  state.useFrontCamera = !state.useFrontCamera;
  startCamera();
});

document.getElementById('shutter-btn').addEventListener('click', () => {
  const video = document.getElementById('camera-video');
  const canvas = document.getElementById('camera-canvas');
  canvas.width = video.videoWidth || 640;
  canvas.height = video.videoHeight || 480;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(video, 0, 0);
  state.capturedImage = canvas.toDataURL('image/jpeg', 0.85);

  const preview = document.getElementById('captured-preview');
  preview.src = state.capturedImage;
  document.getElementById('camera-preview-container').style.display = 'block';
  document.getElementById('camera-video').style.display = 'none';
  document.getElementById('camera-controls').style.display = 'none';
  document.getElementById('camera-review-controls').style.display = 'flex';
  document.querySelector('.camera-overlay').style.display = 'none';

  stopCamera();
});

document.getElementById('retake-btn').addEventListener('click', () => {
  state.capturedImage = null;
  startCamera();
});

document.getElementById('analyze-btn').addEventListener('click', () => {
  showScreen('analyzing-screen');
  runAnalysis();
});

document.getElementById('gallery-btn').addEventListener('click', () => {
  document.getElementById('gallery-input').click();
});

document.getElementById('gallery-input').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    state.capturedImage = ev.target.result;
    const preview = document.getElementById('captured-preview');
    preview.src = state.capturedImage;
    document.getElementById('camera-preview-container').style.display = 'block';
    document.getElementById('camera-video').style.display = 'none';
    document.getElementById('camera-controls').style.display = 'none';
    document.getElementById('camera-review-controls').style.display = 'flex';
    document.querySelector('.camera-overlay').style.display = 'none';
    stopCamera();
  };
  reader.readAsDataURL(file);
});

// ── Analysis ─────────────────────────────────────────────────
function runAnalysis() {
  const steps = ['step1','step2','step3'];
  let idx = 0;
  steps.forEach(s => document.getElementById(s).classList.remove('active','done'));
  document.getElementById('step1').classList.add('active');

  const advance = () => {
    if (idx < steps.length - 1) {
      document.getElementById(steps[idx]).classList.remove('active');
      document.getElementById(steps[idx]).classList.add('done');
      idx++;
      document.getElementById(steps[idx]).classList.add('active');
    }
  };

  setTimeout(advance, 1000);
  setTimeout(advance, 2000);

  setTimeout(() => {
    steps.forEach(s => {
      document.getElementById(s).classList.remove('active');
      document.getElementById(s).classList.add('done');
    });
    // Simulate AI detection
    state.ingredients = simulateAIDetection();
    savePantry();
    showScreen('ingredient-screen');
    renderIngredientList();
    // Show captured image
    const thumb = document.getElementById('ingredient-photo-thumb');
    if (state.capturedImage) {
      thumb.innerHTML = `<img src="${state.capturedImage}" alt="Scanned fridge" />`;
    } else {
      thumb.innerHTML = '';
    }
    document.getElementById('ingredient-count').textContent =
      `${state.ingredients.length} ingredients detected`;
  }, 3200);
}

// ── Ingredient Screen ─────────────────────────────────────────
function renderIngredientList() {
  const list = document.getElementById('ingredient-list');
  document.getElementById('ingredient-count').textContent =
    `${state.ingredients.length} ingredient${state.ingredients.length !== 1 ? 's' : ''}`;

  if (state.ingredients.length === 0) {
    list.innerHTML = `
      <div style="text-align:center;padding:48px 20px;color:var(--text3);">
        <i class="fa-solid fa-basket-shopping" style="font-size:48px;margin-bottom:16px;display:block;"></i>
        <p style="font-size:15px;font-weight:600;">No ingredients yet</p>
        <p style="font-size:13px;margin-top:4px;">Tap + to add ingredients manually</p>
      </div>`;
    return;
  }

  list.innerHTML = state.ingredients.map((ing, idx) => `
    <div class="ingredient-item" data-idx="${idx}">
      <div class="ingredient-emoji">${ing.emoji}</div>
      <div class="ingredient-info">
        <div class="ingredient-name">${ing.name}</div>
        <div class="ingredient-qty">${ing.qty || 'In fridge'}</div>
      </div>
      <div class="ingredient-item-actions">
        <button class="edit-ingredient-btn" data-idx="${idx}" title="Edit">
          <i class="fa-solid fa-pen"></i>
        </button>
        <button class="delete-ingredient-btn" data-idx="${idx}" title="Delete">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    </div>
  `).join('');

  // Edit
  list.querySelectorAll('.edit-ingredient-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const i = parseInt(btn.dataset.idx);
      const ing = state.ingredients[i];
      const newName = prompt('Edit ingredient name:', ing.name);
      if (newName && newName.trim()) {
        state.ingredients[i].name = newName.trim();
        state.ingredients[i].emoji = getEmojiForIngredient(newName.trim()) || ing.emoji;
        savePantry();
        renderIngredientList();
      }
    });
  });

  // Delete
  list.querySelectorAll('.delete-ingredient-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const i = parseInt(btn.dataset.idx);
      state.ingredients.splice(i, 1);
      savePantry();
      renderIngredientList();
      showToast('Ingredient removed');
    });
  });
}

document.getElementById('ingredient-back-btn').addEventListener('click', () => {
  stopCamera();
  showScreen('home-screen');
  updatePantryPreview();
});

document.getElementById('confirm-ingredients-btn').addEventListener('click', () => {
  if (state.ingredients.length === 0) {
    showToast('Add at least one ingredient first!');
    return;
  }
  savePantry();
  updatePantryPreview();
  showScreen('recipes-screen');
  generateRecipes();
});

// ── Add Ingredient Modal ──────────────────────────────────────
document.getElementById('add-ingredient-btn').addEventListener('click', () => {
  const modal = document.getElementById('add-modal');
  modal.style.display = 'flex';
  document.getElementById('ingredient-search').value = '';
  renderSuggestions('');
  document.getElementById('ingredient-search').focus();
});

document.getElementById('close-add-modal').addEventListener('click', () => {
  document.getElementById('add-modal').style.display = 'none';
});

document.getElementById('add-modal').addEventListener('click', (e) => {
  if (e.target === document.getElementById('add-modal')) {
    document.getElementById('add-modal').style.display = 'none';
  }
});

document.getElementById('ingredient-search').addEventListener('input', (e) => {
  renderSuggestions(e.target.value);
});

function renderSuggestions(query) {
  const container = document.getElementById('ingredient-suggestions');
  const q = query.toLowerCase().trim();
  const filtered = q
    ? INGREDIENT_DB.filter(i => i.name.toLowerCase().includes(q)).slice(0, 10)
    : INGREDIENT_DB.slice(0, 12);

  container.innerHTML = filtered.map(i => `
    <div class="suggestion-item" data-name="${i.name}" data-emoji="${i.emoji}">
      <span class="suggestion-emoji">${i.emoji}</span>
      <span class="suggestion-name">${i.name}</span>
    </div>
  `).join('');

  container.querySelectorAll('.suggestion-item').forEach(el => {
    el.addEventListener('click', () => {
      const name = el.dataset.name;
      const emoji = el.dataset.emoji;
      if (!state.ingredients.find(i => i.name === name)) {
        state.ingredients.push({name, emoji, qty: ''});
        savePantry();
        renderIngredientList();
        showToast(`${emoji} ${name} added!`);
      } else {
        showToast(`${name} already in list`);
      }
      document.getElementById('add-modal').style.display = 'none';
    });
  });
}

document.getElementById('add-custom-ingredient').addEventListener('click', () => {
  const query = document.getElementById('ingredient-search').value.trim();
  if (!query) {
    showToast('Please enter an ingredient name');
    return;
  }
  const emoji = getEmojiForIngredient(query) || '🥘';
  const capName = query.charAt(0).toUpperCase() + query.slice(1);
  if (!state.ingredients.find(i => i.name.toLowerCase() === capName.toLowerCase())) {
    state.ingredients.push({name: capName, emoji, qty: ''});
    savePantry();
    renderIngredientList();
    showToast(`${emoji} ${capName} added!`);
  } else {
    showToast(`${capName} already in list`);
  }
  document.getElementById('add-modal').style.display = 'none';
});

// ── Recipe Generation ─────────────────────────────────────────
function generateRecipes() {
  document.getElementById('recipes-generating').style.display = 'flex';
  document.getElementById('recipes-content').style.display = 'none';

  setTimeout(() => {
    const pantryNames = state.ingredients.map(i => i.name.toLowerCase());

    // Score each recipe
    const scored = RECIPE_TEMPLATES.map(r => {
      const matches = r.needs.filter(n => pantryNames.some(p => p.includes(n.toLowerCase()) || n.toLowerCase().includes(p))).length;
      return {...r, matchScore: matches, canMake: matches >= Math.min(2, r.needs.length)};
    }).filter(r => r.matchScore > 0).sort((a,b) => b.matchScore - a.matchScore);

    // Always show at least some recipes even with partial matches
    state.recipes = scored.length > 0 ? scored : RECIPE_TEMPLATES.slice(0, 6).map(r => ({...r, matchScore: 0, canMake: false}));

    document.getElementById('recipes-generating').style.display = 'none';
    document.getElementById('recipes-content').style.display = 'block';
    document.getElementById('recipes-summary-text').textContent =
      `Found ${state.recipes.length} recipes you can make!`;

    renderRecipes('all');
  }, 2200);
}

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.activeCategory = btn.dataset.cat;
    renderRecipes(state.activeCategory);
  });
});

function renderRecipes(category) {
  const grid = document.getElementById('recipes-grid');
  const filtered = category === 'all' ? state.recipes : state.recipes.filter(r => r.category === category);

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:48px 20px;color:var(--text3);">
        <i class="fa-solid fa-face-sad-tear" style="font-size:40px;margin-bottom:12px;display:block;"></i>
        <p>No ${category} recipes found</p>
        <p style="font-size:12px;margin-top:4px;">Try adding more ingredients</p>
      </div>`;
    return;
  }

  grid.innerHTML = filtered.map((r, idx) => {
    const isSaved = state.savedRecipes.find(s => s.name === r.name);
    const bgColor = getCategoryColor(r.category);
    return `
      <div class="recipe-card" data-name="${r.name}" style="animation-delay:${idx * 0.08}s">
        <div class="recipe-card-image" style="background:${bgColor};">
          <span>${r.emoji}</span>
          ${isSaved ? '<div class="save-badge"><i class="fa-solid fa-bookmark"></i></div>' : ''}
        </div>
        <div class="recipe-card-info">
          <div class="recipe-card-name">${r.name}</div>
          <div class="recipe-card-meta">
            <span class="recipe-time"><i class="fa-regular fa-clock"></i>${r.time}</span>
            <span class="recipe-diff diff-${r.difficulty.toLowerCase()}">${r.difficulty}</span>
          </div>
          <div style="margin-top:6px;">
            <span class="recipe-category-chip">${r.category}</span>
          </div>
        </div>
      </div>`;
  }).join('');

  grid.querySelectorAll('.recipe-card').forEach(card => {
    card.addEventListener('click', () => {
      const recipe = state.recipes.find(r => r.name === card.dataset.name);
      if (recipe) openRecipeDetail(recipe);
    });
  });
}

function getCategoryColor(cat) {
  const colors = {
    Breakfast: 'linear-gradient(135deg,#FFE0B2,#FFCC80)',
    Lunch: 'linear-gradient(135deg,#C8E6C9,#A5D6A7)',
    Dinner: 'linear-gradient(135deg,#BBDEFB,#90CAF9)',
    Snacks: 'linear-gradient(135deg,#F8BBD0,#F48FB1)',
    Desserts: 'linear-gradient(135deg,#E1BEE7,#CE93D8)',
  };
  return colors[cat] || 'linear-gradient(135deg,#E8F5E8,#C8E6C9)';
}

document.getElementById('recipes-back-btn').addEventListener('click', () => {
  showScreen('ingredient-screen');
});

// ── Recipe Detail ─────────────────────────────────────────────
function openRecipeDetail(recipe) {
  state.currentRecipe = recipe;
  state.currentServings = 2;
  state.baseServings = 2;

  // Hero
  const hero = document.getElementById('recipe-detail-hero');
  hero.style.background = `linear-gradient(135deg, #1A5C2A, #27AE60)`;
  const existing = hero.querySelector('.hero-emoji');
  if (existing) existing.remove();
  const emojiEl = document.createElement('div');
  emojiEl.className = 'hero-emoji';
  emojiEl.textContent = recipe.emoji;
  hero.prepend(emojiEl);

  document.getElementById('detail-category').textContent = recipe.category;
  document.getElementById('detail-title').textContent = recipe.name;
  document.getElementById('detail-time').innerHTML = `<i class="fa-regular fa-clock"></i> ${recipe.time}`;
  document.getElementById('detail-difficulty').innerHTML = `<i class="fa-solid fa-signal"></i> ${recipe.difficulty}`;
  document.getElementById('detail-servings-display').innerHTML = `<i class="fa-solid fa-users"></i> 2 servings`;

  // Nutrition
  document.getElementById('detail-calories').textContent = recipe.nutrition.calories;
  document.getElementById('detail-protein').textContent = recipe.nutrition.protein + 'g';
  document.getElementById('detail-carbs').textContent = recipe.nutrition.carbs + 'g';
  document.getElementById('detail-fats').textContent = recipe.nutrition.fats + 'g';

  // Servings
  document.getElementById('servings-count').textContent = '2';

  // Ingredients
  renderDetailIngredients(recipe.ingredients, 2);

  // Missing
  const pantryNames = state.ingredients.map(i => i.name.toLowerCase());
  const missing = (recipe.optional || []).filter(o => !pantryNames.some(p => p.includes(o.toLowerCase()) || o.toLowerCase().includes(p)));
  if (missing.length > 0) {
    document.getElementById('missing-section').style.display = 'block';
    document.getElementById('missing-ingredients').innerHTML =
      missing.map(m => `<span class="missing-chip">+ ${m}</span>`).join('');
  } else {
    document.getElementById('missing-section').style.display = 'none';
  }

  // Instructions
  const instrList = document.getElementById('detail-instructions');
  instrList.innerHTML = recipe.instructions.map((step, i) => `
    <li>
      <div class="step-number">${i + 1}</div>
      <div class="step-text">${step}</div>
    </li>
  `).join('');

  // Save button
  const saveBtn = document.getElementById('save-recipe-btn');
  const isSaved = state.savedRecipes.find(s => s.name === recipe.name);
  saveBtn.innerHTML = isSaved
    ? '<i class="fa-solid fa-bookmark"></i> Saved!'
    : '<i class="fa-regular fa-bookmark"></i> Save Recipe';
  saveBtn.className = isSaved ? 'save-recipe-btn saved' : 'save-recipe-btn';

  showScreen('recipe-detail-screen');
}

function renderDetailIngredients(ingredients, servings) {
  const scale = servings / state.baseServings;
  const list = document.getElementById('detail-ingredients');
  list.innerHTML = ingredients.map((ing, i) => {
    const scaledQty = scaleQty(ing.qty, scale);
    return `
      <li>
        <input type="checkbox" id="ing-${i}" />
        <label for="ing-${i}">${ing.name}</label>
        <span class="qty">${scaledQty}</span>
      </li>`;
  }).join('');
}

function scaleQty(qty, scale) {
  if (!qty || scale === 1) return qty;
  return qty.replace(/(\d+\.?\d*)/g, (match) => {
    const n = parseFloat(match) * scale;
    return n % 1 === 0 ? n.toString() : n.toFixed(1);
  });
}

// Servings scaler
document.getElementById('scale-down').addEventListener('click', () => {
  if (state.currentServings > 1) {
    state.currentServings--;
    document.getElementById('servings-count').textContent = state.currentServings;
    document.getElementById('detail-servings-display').innerHTML =
      `<i class="fa-solid fa-users"></i> ${state.currentServings} serving${state.currentServings !== 1 ? 's' : ''}`;
    if (state.currentRecipe) renderDetailIngredients(state.currentRecipe.ingredients, state.currentServings);
    updateNutrition();
  }
});

document.getElementById('scale-up').addEventListener('click', () => {
  if (state.currentServings < 12) {
    state.currentServings++;
    document.getElementById('servings-count').textContent = state.currentServings;
    document.getElementById('detail-servings-display').innerHTML =
      `<i class="fa-solid fa-users"></i> ${state.currentServings} serving${state.currentServings !== 1 ? 's' : ''}`;
    if (state.currentRecipe) renderDetailIngredients(state.currentRecipe.ingredients, state.currentServings);
    updateNutrition();
  }
});

function updateNutrition() {
  const scale = state.currentServings / state.baseServings;
  const n = state.currentRecipe.nutrition;
  document.getElementById('detail-calories').textContent = Math.round(n.calories * scale);
  document.getElementById('detail-protein').textContent = Math.round(n.protein * scale) + 'g';
  document.getElementById('detail-carbs').textContent = Math.round(n.carbs * scale) + 'g';
  document.getElementById('detail-fats').textContent = Math.round(n.fats * scale) + 'g';
}

document.getElementById('recipe-back-btn').addEventListener('click', () => {
  showScreen('recipes-screen');
});

// Save Recipe
document.getElementById('save-recipe-btn').addEventListener('click', () => {
  const recipe = state.currentRecipe;
  const idx = state.savedRecipes.findIndex(s => s.name === recipe.name);
  const btn = document.getElementById('save-recipe-btn');

  if (idx >= 0) {
    state.savedRecipes.splice(idx, 1);
    btn.innerHTML = '<i class="fa-regular fa-bookmark"></i> Save Recipe';
    btn.className = 'save-recipe-btn';
    showToast('Recipe removed from saved');
  } else {
    state.savedRecipes.push(recipe);
    btn.innerHTML = '<i class="fa-solid fa-bookmark"></i> Saved!';
    btn.className = 'save-recipe-btn saved';
    showToast('✅ Recipe saved!');
  }
  localStorage.setItem('sfc_saved', JSON.stringify(state.savedRecipes));
});

// Share
document.getElementById('share-recipe-btn').addEventListener('click', () => {
  const recipe = state.currentRecipe;
  if (navigator.share) {
    navigator.share({
      title: recipe.name,
      text: `Check out this recipe: ${recipe.name} — ${recipe.time}, ${recipe.difficulty}`,
    }).catch(() => {});
  } else {
    navigator.clipboard.writeText(`${recipe.name} — ${recipe.time}, ${recipe.difficulty}`).then(() => {
      showToast('📋 Recipe name copied!');
    });
  }
});

// ── Shopping List ─────────────────────────────────────────────
document.getElementById('shopping-list-btn').addEventListener('click', () => {
  const recipe = state.currentRecipe;
  const pantryNames = state.ingredients.map(i => i.name.toLowerCase());
  const missing = (recipe.optional || []).filter(o =>
    !pantryNames.some(p => p.includes(o.toLowerCase()) || o.toLowerCase().includes(p))
  );
  const missingIngr = recipe.ingredients.filter(i =>
    !pantryNames.some(p => i.name.toLowerCase().includes(p) || p.includes(i.name.toLowerCase()))
  );

  const allMissing = [...new Set([...missing, ...missingIngr.map(i => i.name)])];

  const listEl = document.getElementById('shopping-list-items');
  listEl.innerHTML = `
    <h4 style="margin-bottom:16px;color:var(--text2);font-size:14px;">Shopping list for: <strong>${recipe.name}</strong></h4>
    ${allMissing.map(item => `
      <div class="shopping-list-item">
        <i class="fa-solid fa-cart-plus"></i>
        <span>${getEmojiForIngredient(item)} ${item}</span>
      </div>
    `).join('') || '<p style="color:var(--text3);text-align:center;padding:20px;">You have everything you need!</p>'}
  `;

  document.getElementById('shopping-modal').style.display = 'flex';
});

document.getElementById('close-shopping-modal').addEventListener('click', () => {
  document.getElementById('shopping-modal').style.display = 'none';
});

document.getElementById('shopping-modal').addEventListener('click', (e) => {
  if (e.target === document.getElementById('shopping-modal')) {
    document.getElementById('shopping-modal').style.display = 'none';
  }
});

document.getElementById('copy-shopping-list').addEventListener('click', () => {
  const items = document.querySelectorAll('.shopping-list-item span');
  const text = Array.from(items).map(i => i.textContent.trim()).join('\n');
  if (text) {
    navigator.clipboard.writeText(text).then(() => showToast('📋 Shopping list copied!'));
  } else {
    showToast('No items to copy');
  }
});

// ── Saved Recipes ─────────────────────────────────────────────
function renderSavedRecipes() {
  const empty = document.getElementById('empty-saved');
  const grid = document.getElementById('saved-recipes-grid');

  if (state.savedRecipes.length === 0) {
    empty.style.display = 'block';
    grid.innerHTML = '';
    return;
  }

  empty.style.display = 'none';
  grid.innerHTML = state.savedRecipes.map((r, idx) => {
    const bgColor = getCategoryColor(r.category);
    return `
      <div class="recipe-card" data-name="${r.name}" style="animation-delay:${idx * 0.08}s">
        <div class="recipe-card-image" style="background:${bgColor};">
          <span>${r.emoji}</span>
          <div class="save-badge"><i class="fa-solid fa-bookmark"></i></div>
        </div>
        <div class="recipe-card-info">
          <div class="recipe-card-name">${r.name}</div>
          <div class="recipe-card-meta">
            <span class="recipe-time"><i class="fa-regular fa-clock"></i>${r.time}</span>
            <span class="recipe-diff diff-${r.difficulty.toLowerCase()}">${r.difficulty}</span>
          </div>
          <div style="margin-top:6px;">
            <span class="recipe-category-chip">${r.category}</span>
          </div>
        </div>
      </div>`;
  }).join('');

  grid.querySelectorAll('.recipe-card').forEach(card => {
    card.addEventListener('click', () => {
      const recipe = state.savedRecipes.find(r => r.name === card.dataset.name);
      if (recipe) openRecipeDetail(recipe);
    });
  });
}

document.getElementById('saved-back-btn').addEventListener('click', () => {
  showScreen('home-screen');
});

// ── Init ──────────────────────────────────────────────────────
applyDarkMode();
loadPantry();
renderSuggestions('');

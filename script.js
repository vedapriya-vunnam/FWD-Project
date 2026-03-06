// ── STATE ──
let currentCuisine = '';
let currentCategory = '';

// ── DATA ──
const data = {

  Indian: {
    Snacks: [
      {
        name: 'Samosa',
        img: 'Samosachutney.jpg',
        ing: ['Potatoes','All purpose flour','Green peas','Garam masala','Chili powder','Salt','Oil'],
        steps: [
          'Boil potatoes until soft and mash them',
          'Heat oil and sauté peas with spices',
          'Mix potatoes and peas to make filling',
          'Prepare dough using flour, salt and oil',
          'Roll dough into small circles',
          'Fill with potato mixture and seal edges',
          'Heat oil on medium flame',
          'Deep fry until golden brown',
          'Serve hot with chutney'
        ]
      },
      {
        name: 'Pakora',
        img: 'Pakora.webp',
        ing: ['Gram flour','Onion slices','Green chili','Turmeric','Salt','Water','Oil'],
        steps: [
          'Mix gram flour, salt and spices in a bowl',
          'Add sliced onions and chili',
          'Add water slowly to make thick batter',
          'Heat oil in deep pan',
          'Drop small portions into hot oil',
          'Fry until crispy and golden',
          'Drain excess oil',
          'Serve with tomato sauce'
        ]
      },
      {
        name: 'Medu Vada',
        img: 'Vada.jpeg',
        ing: ['Urad dal','Salt','Pepper','Curry leaves','Oil'],
        steps: [
          'Soak urad dal for 4–5 hours',
          'Grind into smooth thick batter',
          'Add salt, pepper and curry leaves',
          'Whip batter to make it fluffy',
          'Shape into donuts with hole in center',
          'Heat oil in deep pan',
          'Fry until crisp and golden',
          'Serve with coconut chutney'
        ]
      }
    ],

    Meals: [
      {
        name: 'Veg Biryani',
        img: 'Vegetable_Biryani.jpg',
        ing: ['Basmati rice','Mixed vegetables','Onion','Tomato','Biryani masala','Yogurt','Mint leaves'],
        steps: [
          'Wash and soak basmati rice',
          'Cook rice until 70% done and drain',
          'Heat oil and fry onions until golden',
          'Add vegetables and cook with spices',
          'Add yogurt and cook gravy',
          'Layer rice over vegetable masala',
          'Garnish with mint leaves',
          'Cover and cook on low heat 15 minutes',
          'Serve hot with raita'
        ]
      },
      {
        name: 'Paneer Butter Masala',
        img: 'Paneer_Butter_Masala.webp',
        ing: ['Paneer cubes','Tomatoes','Butter','Cream','Ginger garlic paste','Spices'],
        steps: [
          'Blend tomatoes into smooth puree',
          'Heat butter and sauté ginger garlic paste',
          'Add tomato puree and cook well',
          'Add spices and simmer',
          'Add paneer cubes',
          'Cook 5 minutes on low flame',
          'Add fresh cream and mix',
          'Serve with naan or rice'
        ]
      },
      {
        name: 'Dal Tadka',
        img: 'Dal_Tadka.jpeg',
        ing: ['Toor dal','Onion','Tomato','Garlic','Cumin seeds','Ghee','Spices'],
        steps: [
          'Wash and pressure cook dal until soft',
          'Heat ghee in pan',
          'Add cumin seeds and garlic',
          'Sauté onions until golden',
          'Add tomatoes and cook soft',
          'Mix cooked dal',
          'Simmer 5 minutes',
          'Serve hot with rice'
        ]
      }
    ],

    Desserts: [
      {
        name: 'Gulab Jamun',
        img: 'Gulab_jamun.webp',
        ing: ['Milk powder','Flour','Sugar','Cardamom','Oil','Water'],
        steps: [
          'Prepare sugar syrup with sugar and water',
          'Mix milk powder and flour',
          'Add water to form soft dough',
          'Shape into small smooth balls',
          'Heat oil on low flame',
          'Fry balls until brown',
          'Soak in warm sugar syrup 2 hours',
          'Serve warm'
        ]
      },
      {
        name: 'Kheer',
        img: 'Kheer.webp',
        ing: ['Milk','Rice','Sugar','Cardamom','Nuts'],
        steps: [
          'Wash and soak rice 20 minutes',
          'Boil milk in heavy pan',
          'Add rice and cook slowly',
          'Stir continuously to avoid burning',
          'Add sugar and cardamom',
          'Garnish with nuts',
          'Serve hot or chilled'
        ]
      },
      {
        name: 'Mango Shake',
        img: 'Mango_lassi.jpeg',
        ing: ['Ripe mango','Milk','Sugar','Ice cubes'],
        steps: [
          'Peel and chop mango pieces',
          'Add mango, milk and sugar in blender',
          'Blend until smooth',
          'Add ice cubes and blend again',
          'Serve chilled'
        ]
      }
    ]
  },

  Italian: {
    Snacks: [
      {
        name: 'Bruschetta',
        img: 'Bruschetta.jpg',
        ing: ['Bread slices','Tomatoes','Olive oil','Garlic','Basil','Salt'],
        steps: [
          'Toast bread slices until crisp',
          'Chop tomatoes finely',
          'Mix tomatoes with olive oil and salt',
          'Rub toasted bread with garlic',
          'Top with tomato mixture',
          'Garnish with basil leaves',
          'Serve immediately'
        ]
      },
      {
        name: 'Garlic Bread',
        img: 'Garlic_bread.jpg',
        ing: ['Bread','Butter','Garlic','Parsley'],
        steps: [
          'Mix butter with crushed garlic',
          'Spread mixture on bread',
          'Sprinkle parsley on top',
          'Bake at 180°C for 10 minutes',
          'Serve hot'
        ]
      },
      {
        name: 'Arancini',
        img: 'Arancini.jpeg',
        ing: ['Cooked rice','Cheese','Breadcrumbs','Egg','Oil'],
        steps: [
          'Take cooked rice and season well',
          'Place a cheese cube inside',
          'Shape rice around it into balls',
          'Coat with egg and breadcrumbs',
          'Deep fry until golden brown',
          'Serve hot'
        ]
      }
    ],

    Meals: [
      {
        name: 'Supreme Pizza',
        img: 'Supreme_pizza.jpg',
        ing: ['Pizza dough','Tomato sauce','Mozzarella','Bell peppers','Olives','Mushrooms'],
        steps: [
          'Roll pizza dough into round base',
          'Spread tomato sauce evenly',
          'Add mozzarella cheese generously',
          'Top with vegetables and toppings',
          'Bake at 220°C for 15 minutes',
          'Slice and serve hot'
        ]
      },
      {
        name: 'Red Pasta',
        img: 'RedPasta.webp',
        ing: ['Pasta','Tomato sauce','Garlic','Olive oil','Basil','Parmesan'],
        steps: [
          'Boil pasta in salted water until al dente',
          'Heat olive oil and sauté garlic',
          'Add tomato sauce and simmer',
          'Season with salt and basil',
          'Toss pasta with sauce',
          'Serve with parmesan'
        ]
      },
      {
        name: 'Lasagna',
        img: 'Lasagna.webp',
        ing: ['Lasagna sheets','Bolognese sauce','Béchamel sauce','Cheese'],
        steps: [
          'Prepare bolognese and béchamel sauces',
          'Layer sheets, bolognese and béchamel',
          'Add cheese between each layer',
          'Repeat layers until dish is full',
          'Top with cheese and bake 30 minutes at 190°C',
          'Rest 10 minutes before slicing'
        ]
      }
    ],

    Desserts: [
      {
        name: 'Tiramisu',
        img: 'Tiramisu.jpg',
        ing: ['Mascarpone cream','Espresso coffee','Ladyfinger biscuits','Cocoa powder','Sugar'],
        steps: [
          'Brew strong espresso and let cool',
          'Whip mascarpone with sugar until smooth',
          'Dip ladyfingers briefly in coffee',
          'Layer soaked biscuits in dish',
          'Spread mascarpone cream on top',
          'Repeat layers',
          'Refrigerate 4 hours',
          'Dust cocoa powder before serving'
        ]
      },
      {
        name: 'Gelato',
        img: 'Gelato.jpeg',
        ing: ['Whole milk','Sugar','Egg yolks','Flavoring of choice'],
        steps: [
          'Heat milk with sugar until dissolved',
          'Whisk egg yolks until pale',
          'Slowly add warm milk to yolks',
          'Cook custard base until thickened',
          'Add flavor and cool completely',
          'Churn in ice cream maker',
          'Freeze until firm and serve'
        ]
      },
      {
        name: 'Vanilla Milkshake',
        img: 'Vanilla_milkshake.jpg',
        ing: ['Vanilla ice cream','Chilled milk','Sugar','Vanilla extract'],
        steps: [
          'Add ice cream and milk to blender',
          'Add sugar and vanilla extract',
          'Blend until smooth and creamy',
          'Adjust thickness with more milk',
          'Serve immediately in tall glass'
        ]
      }
    ]
  },

  American: {
    Snacks: [
      {
        name: 'French Fries',
        img: 'French_Fries.jpeg',
        ing: ['Potatoes','Salt','Oil','Paprika (optional)'],
        steps: [
          'Peel and cut potatoes into strips',
          'Soak in cold water 30 minutes',
          'Drain and pat completely dry',
          'Deep fry at 160°C for 5 minutes (blanch)',
          'Increase oil to 190°C and fry again until golden',
          'Drain and sprinkle salt immediately',
          'Serve hot'
        ]
      },
      {
        name: 'Nachos with Guacamole',
        img: 'Nachos_with_guacamole.jpeg',
        ing: ['Tortilla chips','Cheddar cheese','Salsa','Avocado','Lime','Sour cream'],
        steps: [
          'Arrange chips on oven tray',
          'Mash avocado with lime and salt for guacamole',
          'Sprinkle cheese generously over chips',
          'Add jalapeños and toppings',
          'Bake at 180°C until cheese melts',
          'Top with guacamole and sour cream',
          'Serve immediately'
        ]
      },
      {
        name: 'Popcorn',
        img: 'Popcorn.jpg',
        ing: ['Popcorn kernels','Butter','Salt','Seasoning of choice'],
        steps: [
          'Heat a large heavy pot over medium-high heat',
          'Add a thin layer of oil',
          'Add kernels and cover with lid',
          'Shake pan every 30 seconds',
          'Remove when popping slows',
          'Toss with melted butter and salt',
          'Serve warm'
        ]
      }
    ],

    Meals: [
      {
        name: 'Cheeseburger',
        img: 'Cheeseburger.jpg',
        ing: ['Beef patty','Burger bun','Cheddar cheese','Lettuce','Tomato','Onion','Pickles','Sauce'],
        steps: [
          'Season beef patty with salt and pepper',
          'Grill on high heat 3–4 minutes per side',
          'Place cheese on patty in last minute',
          'Toast buns lightly on grill',
          'Build burger: bun, sauce, lettuce, tomato',
          'Add patty with melted cheese',
          'Top with onion, pickles and bun',
          'Serve hot with fries'
        ]
      },
      {
        name: 'Hot Dog',
        img: 'Hot_dog_with_mustard.jpg',
        ing: ['Beef sausage','Hot dog bun','Yellow mustard','Ketchup','Relish'],
        steps: [
          'Grill or boil sausage until cooked through',
          'Lightly toast the bun',
          'Place sausage in bun',
          'Add mustard and ketchup',
          'Top with relish or onions',
          'Serve immediately'
        ]
      },
      {
        name: 'Steak Frites',
        img: 'Steak_frites.jpeg',
        ing: ['Ribeye steak','Salt','Black pepper','Butter','Garlic','Rosemary'],
        steps: [
          'Bring steak to room temperature',
          'Season generously with salt and pepper',
          'Heat cast iron pan until smoking',
          'Sear steak 3 minutes each side',
          'Add butter, garlic and rosemary',
          'Baste steak continuously with butter',
          'Rest 5 minutes before slicing',
          'Serve with fries'
        ]
      }
    ],

    Desserts: [
      {
        name: 'Chocolate Brownie',
        img: 'Chocolatebrownie.webp',
        ing: ['Dark chocolate','Butter','Sugar','Eggs','Flour','Salt','Vanilla'],
        steps: [
          'Preheat oven to 180°C',
          'Melt chocolate and butter together',
          'Whisk sugar and eggs until fluffy',
          'Fold in chocolate mixture',
          'Sift in flour and salt, fold gently',
          'Pour into lined baking tin',
          'Bake 22–25 minutes',
          'Cool completely before slicing'
        ]
      },
      {
        name: 'Pancakes',
        img: 'Stack_of_pancakes.jpg',
        ing: ['All-purpose flour','Milk','Eggs','Sugar','Baking powder','Butter','Maple syrup'],
        steps: [
          'Whisk dry ingredients in a bowl',
          'Mix wet ingredients separately',
          'Fold wet into dry — do not over-mix',
          'Heat buttered non-stick pan on medium',
          'Pour ¼ cup batter per pancake',
          'Flip when bubbles form on surface',
          'Cook other side until golden',
          'Stack and serve with maple syrup'
        ]
      },
      {
        name: 'Chocolate Milkshake',
        img: 'Chocolate_milkshake.jpeg',
        ing: ['Chocolate ice cream','Chilled milk','Chocolate syrup','Whipped cream'],
        steps: [
          'Add ice cream and milk to blender',
          'Drizzle in chocolate syrup',
          'Blend on high until creamy',
          'Pour into tall glass',
          'Top with whipped cream',
          'Drizzle extra chocolate syrup',
          'Serve immediately with straw'
        ]
      }
    ]
  }

};

// ── NAVIGATION ──
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + id).classList.add('active');
  window.scrollTo(0, 0);
}

// ── USER STORE (in-memory) ──
const users = [];

function goHome() {
  currentCuisine = '';
  currentCategory = '';
  showPage('login');
}

// ── TAB SWITCHER ──
function switchAuthTab(tab) {
  const isIn = tab === 'in';
  document.getElementById('panel-in').style.display = isIn ? '' : 'none';
  document.getElementById('panel-up').style.display = isIn ? 'none' : '';
  document.getElementById('si-err').textContent = '';
  document.getElementById('su-err').textContent = '';
  document.getElementById('su-ok').style.display = 'none';
}

// ── SIGN IN (email + password) ──
function doSignIn() {
  const email = document.getElementById('si-email').value.trim().toLowerCase();
  const pass  = document.getElementById('si-pass').value.trim();
  const err   = document.getElementById('si-err');

  if (!email || !pass) { err.textContent = '❌ Please fill in all fields.'; return; }

  const match = users.find(u => u.email === email && u.password === pass);
  if (match) {
    err.textContent = '';
    showPage('cuisine');
  } else {
    err.textContent = '❌ Email or password is incorrect.';
  }
}

// ── SIGN UP (name + email + password) ──
function doSignUp() {
  const name  = document.getElementById('su-name').value.trim();
  const email = document.getElementById('su-email').value.trim().toLowerCase();
  const pass  = document.getElementById('su-pass').value.trim();
  const err   = document.getElementById('su-err');
  const ok    = document.getElementById('su-ok');

  err.textContent = ''; ok.style.display = 'none';

  if (!name || !email || !pass)         { err.textContent = '❌ Please fill in all fields.'; return; }
  if (!email.includes('@'))             { err.textContent = '❌ Please enter a valid email.'; return; }
  if (pass.length < 4)                  { err.textContent = '❌ Password must be at least 4 characters.'; return; }
  if (users.find(u => u.email===email)) { err.textContent = '❌ An account with this email already exists.'; return; }

  users.push({ name, email, password: pass });
  ok.style.display = 'block';

  // Auto sign in and go straight to main page
  setTimeout(() => {
    document.getElementById('si-email').value = email;
    document.getElementById('si-pass').value  = pass;
    switchAuthTab('in');
    showPage('cuisine');
  }, 900);
}

// Enter key support
document.addEventListener('keydown', function(e) {
  if (e.key === 'Enter' && document.getElementById('page-login').classList.contains('active')) {
    const isIn = document.getElementById('panel-in').style.display !== 'none';
    if (isIn) doSignIn(); else doSignUp();
  }
});

// ── CUISINE ──
function chooseCuisine(c) {
  currentCuisine = c;

  // Update category page labels
  const icons = { Indian: '🪔', Italian: '🍕', American: '🍔' };
  document.getElementById('cat-badge').innerHTML = icons[c] + ' ' + c + ' Cuisine';
  document.getElementById('crumb-cuisine').textContent = c;
  document.getElementById('crumb-cuisine-r').textContent = c;

  showPage('category');
}

// ── CATEGORY ──
function chooseCategory(cat) {
  currentCategory = cat;
  document.getElementById('crumb-category-r').textContent = cat;

  // Build recipe title
  const catLabels = { Snacks: 'Snacks', Meals: 'Meals', Desserts: 'Desserts & Shakes' };
  document.getElementById('recipes-title').innerHTML =
    currentCuisine + ' — <em>' + catLabels[cat] + '</em>';

  renderRecipes();
  showPage('recipes');
}

// ── RENDER RECIPES ──
function renderRecipes() {
  const grid = document.getElementById('recipes-grid');
  const recipes = data[currentCuisine][currentCategory];

  grid.innerHTML = recipes.map((r, i) => `
    <div class="recipe-card">
      <div class="recipe-img-wrap">
        <img src="${r.img}" alt="${r.name}" loading="lazy">
        <span class="recipe-num">Recipe ${String(i + 1).padStart(2, '0')}</span>
      </div>
      <div class="recipe-body">
        <h3 class="recipe-name">${r.name}</h3>

        <div class="section-label">Ingredients</div>
        <ul class="ing-list">
          ${r.ing.map(ing => `<li>${ing}</li>`).join('')}
        </ul>

        <div class="section-label">Method</div>
        <ol class="steps-list">
          ${r.steps.map(s => `<li>${s}</li>`).join('')}
        </ol>
      </div>
    </div>
  `).join('');
}

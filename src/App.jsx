import './App.css';
import RecipeCard from './components/RecipeCard';

// Sample recipe data
const recipes = [
  {
    id: 1,
    name: 'Pasta Carbonara',
    cookingTime: '25 mins',
    difficulty: 'Medium',
    description: 'A classic Italian pasta dish with eggs, cheese, pancetta, and black pepper.',
    image: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=500&h=750&dpr=1',
    ingredients: [
      '400g spaghetti',
      '200g pancetta or guanciale',
      '4 large eggs',
      '50g pecorino cheese',
      '50g parmesan',
      'Freshly ground black pepper',
      'Salt'
    ],
    dietaryTags: []
  },
  {
    id: 2,
    name: 'Vegetable Stir Fry',
    cookingTime: '15 mins',
    difficulty: 'Easy',
    description: 'Quick and healthy vegetable stir fry with a savory sauce.',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=60',
    ingredients: [
      '2 cups mixed vegetables (bell peppers, broccoli, carrots)',
      '2 tbsp soy sauce',
      '1 tbsp sesame oil',
      '2 cloves garlic, minced',
      '1 tsp ginger, grated',
      '1 tbsp honey or maple syrup',
      '2 tbsp vegetable oil',
      'Sesame seeds for garnish'
    ],
    dietaryTags: ['Vegetarian', 'Vegan', 'Gluten-Free']
  },
  {
    id: 3,
    name: 'Chocolate Lava Cake',
    cookingTime: '20 mins',
    difficulty: 'Hard',
    description: 'Decadent chocolate cake with a molten chocolate center, best served warm with ice cream.',
    image: 'https://images.pexels.com/photos/3026804/pexels-photo-3026804.jpeg?auto=compress&cs=tinysrgb&w=500&h=750&dpr=1',
    ingredients: [
      '100g dark chocolate',
      '100g butter',
      '2 eggs',
      '2 egg yolks',
      '50g sugar',
      '50g all-purpose flour',
      'Pinch of salt',
      'Powdered sugar for dusting'
    ],
    dietaryTags: ['Vegetarian']
  },
  {
    id: 4,
    name: 'Avocado Toast',
    cookingTime: '5 mins',
    difficulty: 'Easy',
    description: 'Simple and nutritious breakfast or snack with creamy avocado on toasted bread.',
    image: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=500&auto=format&fit=crop&q=60',
    ingredients: [
      '2 slices whole grain bread',
      '1 ripe avocado',
      '1 small tomato, sliced',
      'Red pepper flakes',
      'Salt and pepper to taste',
      'Lemon juice',
      'Fresh herbs (optional)'
    ],
    dietaryTags: ['Vegetarian', 'Vegan', 'Dairy-Free']
  }
];

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>🍳 Recipe Collection</h1>
        <p>Discover delicious recipes for every occasion</p>
      </header>
      
      <div className="recipes-container">
        {recipes.map(recipe => (
          <RecipeCard
            key={recipe.id}
            name={recipe.name}
            cookingTime={recipe.cookingTime}
            difficulty={recipe.difficulty}
            description={recipe.description}
            image={recipe.image}
            ingredients={recipe.ingredients}
            dietaryTags={recipe.dietaryTags}
          />
        ))}
      </div>
    </div>
  );
}

export default App;

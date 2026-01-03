export const mockDishes = {
  starter: [
    {
      id: 1,
      name: "Spring Rolls",
      shortDescription: "Crispy vegetable spring rolls with sweet chili sauce",
      fullDescription: "Fresh vegetables including cabbage, carrots, and bean sprouts wrapped in thin pastry and fried to golden perfection. Served with homemade sweet chili dipping sauce.",
      image: "https://images.unsplash.com/photo-1528671042583-792032256361?w=400",
      ingredients: [
        { name: "Spring Roll Wrappers", quantity: "6 sheets" },
        { name: "Cabbage", quantity: "1 cup, shredded" },
        { name: "Carrots", quantity: "1 cup, julienned" },
        { name: "Bean Sprouts", quantity: "1/2 cup" },
        { name: "Sweet Chili Sauce", quantity: "1/4 cup" }
      ]
    },
    {
      id: 2,
      name: "Garlic Bread",
      shortDescription: "Toasted bread with garlic butter and herbs",
      fullDescription: "Freshly baked bread slices topped with garlic butter, parsley, and a hint of parmesan cheese. Toasted to golden brown and served warm.",
      image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400",
      ingredients: [
        { name: "Baguette", quantity: "1 loaf" },
        { name: "Butter", quantity: "1/2 cup" },
        { name: "Garlic", quantity: "4 cloves" },
        { name: "Parsley", quantity: "2 tbsp" },
        { name: "Parmesan Cheese", quantity: "1/4 cup" }
      ]
    },
    {
      id: 3,
      name: "Bruschetta",
      shortDescription: "Toasted bread with tomatoes and basil",
      fullDescription: "Grilled bread rubbed with garlic and topped with fresh tomatoes, basil, mozzarella, and drizzled with balsamic glaze.",
      image: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?w=400",
      ingredients: [
        { name: "Baguette", quantity: "1 baguette" },
        { name: "Tomatoes", quantity: "3 large" },
        { name: "Fresh Basil", quantity: "10 leaves" },
        { name: "Mozzarella", quantity: "1 cup" },
        { name: "Balsamic Glaze", quantity: "2 tbsp" }
      ]
    }
  ],
  mainCourse: [
    {
      id: 4,
      name: "Grilled Salmon",
      shortDescription: "Atlantic salmon with lemon butter sauce",
      fullDescription: "Fresh Atlantic salmon fillet grilled to perfection, served with a creamy lemon butter sauce, seasonal vegetables, and wild rice.",
      image: "https://images.unsplash.com/photo-1467003909585-2f1a727b02e6?w=400",
      ingredients: [
        { name: "Salmon Fillet", quantity: "200g" },
        { name: "Lemon", quantity: "1 whole" },
        { name: "Butter", quantity: "3 tbsp" },
        { name: "Asparagus", quantity: "6 spears" },
        { name: "Wild Rice", quantity: "1 cup" }
      ]
    },
    {
      id: 5,
      name: "Chicken Parmesan",
      shortDescription: "Breaded chicken with marinara and mozzarella",
      fullDescription: "Tender chicken breast breaded and fried, topped with marinara sauce and melted mozzarella cheese. Served with spaghetti.",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400",
      ingredients: [
        { name: "Chicken Breast", quantity: "2 pieces" },
        { name: "Breadcrumbs", quantity: "1 cup" },
        { name: "Marinara Sauce", quantity: "1 cup" },
        { name: "Mozzarella", quantity: "200g" },
        { name: "Spaghetti", quantity: "200g" }
      ]
    },
    {
      id: 6,
      name: "Beef Stir Fry",
      shortDescription: "Tender beef with mixed vegetables",
      fullDescription: "Sliced beef stir-fried with bell peppers, onions, and broccoli in a savory soy-ginger sauce. Served with steamed rice.",
      image: "https://images.unsplash.com/photo-1512051843316-a43e8c3def70?w=400",
      ingredients: [
        { name: "Beef Sirloin", quantity: "300g" },
        { name: "Bell Peppers", quantity: "2 mixed" },
        { name: "Broccoli", quantity: "1 cup" },
        { name: "Soy Sauce", quantity: "1/4 cup" },
        { name: "Ginger", quantity: "1 tbsp" }
      ]
    }
  ],
  dessert: [
    {
      id: 7,
      name: "Chocolate Lava Cake",
      shortDescription: "Warm chocolate cake with molten center",
      fullDescription: "Decadent chocolate cake with a warm, gooey molten chocolate center. Served with vanilla ice cream and fresh berries.",
      image: "https://images.unsplash.com/photo-1578984846502-75a5c2472a6f?w=400",
      ingredients: [
        { name: "Dark Chocolate", quantity: "200g" },
        { name: "Butter", quantity: "100g" },
        { name: "Eggs", quantity: "2 large" },
        { name: "Sugar", quantity: "1/2 cup" },
        { name: "Vanilla Ice Cream", quantity: "1 scoop" }
      ]
    },
    {
      id: 8,
      name: "Tiramisu",
      shortDescription: "Classic Italian coffee-flavored dessert",
      fullDescription: "Layers of coffee-soaked ladyfingers, mascarpone cream, and cocoa powder. A traditional Italian dessert with rich coffee flavor.",
      image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400",
      ingredients: [
        { name: "Ladyfingers", quantity: "24 pieces" },
        { name: "Mascarpone", quantity: "500g" },
        { name: "Espresso", quantity: "1 cup" },
        { name: "Cocoa Powder", quantity: "2 tbsp" },
        { name: "Egg Yolks", quantity: "4" }
      ]
    },
    {
      id: 9,
      name: "Fruit Tart",
      shortDescription: "Fresh seasonal fruits on pastry cream",
      fullDescription: "Buttery tart shell filled with vanilla pastry cream and topped with an assortment of fresh seasonal fruits.",
      image: "https://images.unsplash.com/photo-1567313522978-bd925243eaa2?w=400",
      ingredients: [
        { name: "Tart Shell", quantity: "1 piece" },
        { name: "Pastry Cream", quantity: "1 cup" },
        { name: "Mixed Berries", quantity: "2 cups" },
        { name: "Kiwi", quantity: "2 sliced" },
        { name: "Apricot Glaze", quantity: "2 tbsp" }
      ]
    }
  ],
  classic: [
    {
      id: 10,
      name: "Caesar Salad",
      shortDescription: "Romaine lettuce with Caesar dressing",
      fullDescription: "Crisp romaine lettuce tossed with homemade Caesar dressing, croutons, and parmesan cheese. A timeless classic.",
      image: "https://images.unsplash.com/photo-1551248428-5d04406c4cbd?w=400",
      ingredients: [
        { name: "Romaine Lettuce", quantity: "2 heads" },
        { name: "Caesar Dressing", quantity: "1/2 cup" },
        { name: "Croutons", quantity: "1 cup" },
        { name: "Parmesan", quantity: "1/2 cup" },
        { name: "Lemon", quantity: "1 wedge" }
      ]
    },
    {
      id: 11,
      name: "Margherita Pizza",
      shortDescription: "Classic pizza with tomato, mozzarella, basil",
      fullDescription: "Traditional Italian pizza with tomato sauce, fresh mozzarella, and basil leaves on a thin crispy crust.",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400",
      ingredients: [
        { name: "Pizza Dough", quantity: "1 ball" },
        { name: "Tomato Sauce", quantity: "1/2 cup" },
        { name: "Fresh Mozzarella", quantity: "200g" },
        { name: "Fresh Basil", quantity: "10 leaves" },
        { name: "Olive Oil", quantity: "2 tbsp" }
      ]
    },
    {
      id: 12,
      name: "Fish and Chips",
      shortDescription: "Beer-battered cod with crispy fries",
      fullDescription: "Fresh cod fish in beer batter, deep-fried to golden perfection with crispy french fries and tartar sauce.",
      image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400",
      ingredients: [
        { name: "Cod Fillet", quantity: "2 pieces" },
        { name: "Beer Batter", quantity: "1 cup" },
        { name: "Potatoes", quantity: "4 large" },
        { name: "Tartar Sauce", quantity: "1/4 cup" },
        { name: "Lemon", quantity: "1 wedge" }
      ]
    }
  ]
};

export const categories = [
  { id: 'starter', name: 'Starter', label: 'Starters' },
  { id: 'mainCourse', name: 'Main Course', label: 'Main Courses' },
  { id: 'dessert', name: 'Dessert', label: 'Desserts' },
  { id: 'classic', name: 'Classic', label: 'Classics' }
];

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card.jsx'; 
import { Button } from '../components/ui/Btn.jsx';
import { ShoppingCart } from 'lucide-react';
import { useToast } from '../components/ui/use-toast.jsx'; // Corrected import path

// Placeholder product data (to be replaced with an actual API fetch)
const mockProducts = [
  { id: 1, brand: 'Apple', details: 'MacBook Pro 14 inch', price: 1999, category: 'Laptop', img: 'https://placehold.co/400x300/F0F0F0/000000?text=MacBook' },
  { id: 2, brand: 'Samsung', details: 'Galaxy S24 Ultra', price: 1199, category: 'Mobile', img: 'https://placehold.co/400x300/F0F0F0/000000?text=Galaxy' },
  { id: 3, brand: 'Sony', details: 'WH-1000XM5 Headphones', price: 349, category: 'Head_Phones', img: 'https://placehold.co/400x300/F0F0F0/000000?text=Headphones' },
  { id: 4, brand: 'JBL', details: 'Flip 6 Bluetooth Speaker', price: 129, category: 'Speakers', img: 'https://placehold.co/400x300/F0F0F0/000000?text=Speaker' },
  { id: 5, brand: 'LG', details: 'C2 OLED Smart TV', price: 1599, category: 'Smart_TV', img: 'https://placehold.co/400x300/F0F0F0/000000?text=LG+TV' },
  { id: 6, brand: 'Dell', details: 'XPS 13 Laptop', price: 1299, category: 'Laptop', img: 'https://placehold.co/400x300/F0F0F0/000000?text=Dell+XPS' },
  { id: 7, brand: 'Google', details: 'Pixel 8 Pro', price: 999, category: 'Mobile', img: 'https://placehold.co/400x300/F0F0F0/000000?text=Google+Pixel' },
  { id: 8, brand: 'Bose', details: 'QuietComfort Earbuds II', price: 299, category: 'Head_Phones', img: 'https://placehold.co/400x300/F0F0F0/000000?text=Bose+Earbuds' },
];

const Home = () => {
  const [products, setProducts] = useState(mockProducts);
  const [cart, setCart] = useState(() => {
    try {
      const storedCart = localStorage.getItem('cart');
      return storedCart ? JSON.parse(storedCart) : [];
    } catch (error) {
      console.error("Failed to parse cart from localStorage", error);
      return [];
    }
  });
  const [filter, setFilter] = useState('All');
  const { toast } = useToast();

  // Save cart to local storage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // Handler for adding a product to the cart
  const handleAddToCart = (product) => {
    const existingProduct = cart.find(item => item.id === product.id);
    if (existingProduct) {
      toast({
        title: "Product already in cart!",
        description: `${product.brand} is already in your cart.`,
        variant: "destructive",
      });
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
      toast({
        title: "Added to cart!",
        description: `${product.brand} has been added to your cart.`,
      });
    }
  };

  // Handler for category filter change
  const handleFilterChange = (e) => {
    setFilter(e.target.value);
  };

  // Filter products based on the selected category
  const filteredProducts = products.filter(product => {
    if (filter === 'All') return true;
    return product.category === filter;
  });

  return (
    <div className="container py-8">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-100">Our Products</h1>
        <div className="mt-4 flex justify-center items-center">
          <label htmlFor="filter" className="text-lg font-medium text-gray-700 dark:text-gray-300 mr-2">Filter by Category:</label>
          <select 
            id="filter" 
            value={filter} 
            onChange={handleFilterChange}
            className="rounded-md border border-gray-300 p-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100"
          >
            <option value="All">All</option>
            <option value="Laptop">Laptop</option>
            <option value="Mobile">Mobile</option>
            <option value="Head_Phones">Head Phones</option>
            <option value="Speakers">Speakers</option>
            <option value="Smart_TV">Smart TV</option>
          </select>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.map(product => (
          <Card key={product.id} className="flex flex-col overflow-hidden transition-transform transform hover:scale-105 hover:shadow-xl">
            <img 
              src={product.img} 
              alt={product.brand} 
              className="aspect-video object-cover" 
              onError={(e) => e.target.src = 'https://placehold.co/400x300/F0F0F0/000000?text=Image+Not+Found'}
            />
            <CardHeader>
              <CardTitle className="text-lg font-semibold">{product.brand}</CardTitle>
              <p className="text-sm text-gray-500 dark:text-gray-400">{product.details}</p>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col justify-between p-4 pt-0">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xl font-bold text-gray-900 dark:text-gray-50">${product.price}</span>
                <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800 dark:bg-blue-900 dark:text-blue-100">
                  {product.category.replace('_', ' ')}
                </span>
              </div>
              <Button onClick={() => handleAddToCart(product)} className="w-full">
                <ShoppingCart size={16} className="mr-2" />
                Add to Cart
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Home;

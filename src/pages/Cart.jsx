import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card.jsx'; 
import { Button } from '../components/ui/Btn.jsx';
import { Trash2, Plus, Minus, ShoppingCart } from 'lucide-react';
import { useToast } from '../components/ui/use-toast.jsx'; // Corrected import path

const Cart = () => {
  const [cart, setCart] = useState(() => {
    try {
      const storedCart = localStorage.getItem('cart');
      return storedCart ? JSON.parse(storedCart) : [];
    } catch (error) {
      console.error("Failed to parse cart from localStorage", error);
      return [];
    }
  });
  const { toast } = useToast();

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const handleUpdateQuantity = (productId, change) => {
    setCart(prevCart => {
      const newCart = prevCart.map(item =>
        item.id === productId
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item
      );
      return newCart;
    });
  };

  const handleRemoveItem = (productId) => {
    setCart(prevCart => {
      const newCart = prevCart.filter(item => item.id !== productId);
      if (newCart.length === 0) {
        localStorage.removeItem('cart');
      }
      toast({
        title: "Item removed",
        description: "The product has been removed from your cart.",
      });
      return newCart;
    });
  };

  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="container py-8">
      <h1 className="text-4xl font-bold text-center mb-8 text-gray-800 dark:text-gray-100">Your Cart</h1>
      
      {cart.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
          <ShoppingCart size={64} className="text-gray-400 dark:text-gray-600 mb-4" />
          <p className="text-xl font-medium text-gray-600 dark:text-gray-400">Your cart is empty.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <div className="md:col-span-2 lg:col-span-3 space-y-4">
            {cart.map(item => (
              <Card key={item.id} className="flex items-center p-4 dark:bg-gray-800 dark:border-gray-700">
                <img 
                  src={item.img} 
                  alt={item.brand} 
                  className="w-24 h-24 object-cover rounded-md mr-4" 
                  onError={(e) => e.target.src = 'https://placehold.co/400x300/F0F0F0/000000?text=Image+Not+Found'}
                />
                <div className="flex-1">
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-50">{item.brand}</h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{item.details}</p>
                  <p className="text-base font-bold text-blue-600 dark:text-blue-400">${item.price}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="icon" onClick={() => handleUpdateQuantity(item.id, -1)}>
                    <Minus size={16} />
                  </Button>
                  <span className="font-medium w-6 text-center text-gray-800 dark:text-gray-100">{item.quantity}</span>
                  <Button variant="outline" size="icon" onClick={() => handleUpdateQuantity(item.id, 1)}>
                    <Plus size={16} />
                  </Button>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => handleRemoveItem(item.id)} 
                  className="text-red-500 hover:text-red-700 ml-4"
                >
                  <Trash2 size={20} />
                </Button>
              </Card>
            ))}
          </div>

          {/* Cart Summary */}
          <Card className="p-6 dark:bg-gray-800 dark:border-gray-700">
            <CardTitle className="text-xl font-bold mb-4 text-gray-800 dark:text-gray-100">Cart Total</CardTitle>
            <div className="space-y-2">
              <div className="flex justify-between font-medium text-gray-700 dark:text-gray-300">
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-medium text-gray-700 dark:text-gray-300">
                <span>Shipping</span>
                <span>$0.00</span>
              </div>
              <div className="flex justify-between font-bold text-xl border-t pt-2 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-50">
                <span>Total</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
            </div>
            <Button className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white">
              Proceed to Checkout
            </Button>
          </Card>
        </div>
      )}
    </div>
  );
};

export default Cart;

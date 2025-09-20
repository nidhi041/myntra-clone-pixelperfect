import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle, Package, Truck, Home, Download } from "lucide-react";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const OrderConfirmation = () => {
  const navigate = useNavigate();
  
  // Generate random order ID
  const orderId = `MYN${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
  const estimatedDelivery = new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Success Message */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-12 w-12 text-success" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Order Placed Successfully!</h1>
            <p className="text-muted-foreground">
              Thank you for shopping with Myntra. Your order has been confirmed.
            </p>
          </div>

          {/* Order Details Card */}
          <div className="bg-card rounded-lg border border-border p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Order Details</h2>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Download Invoice
              </Button>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-medium mb-2">Order Information</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Order ID:</span>
                    <span className="font-medium">{orderId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Order Date:</span>
                    <span>{new Date().toLocaleDateString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Payment Method:</span>
                    <span>Credit Card</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Amount:</span>
                    <span className="font-semibold">₹2,398</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="font-medium mb-2">Delivery Information</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Estimated Delivery:</span>
                    <span className="font-medium">{estimatedDelivery}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Delivery Address:</span>
                    <span className="text-right">
                      123 Main Street<br />
                      Mumbai, 400001
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Order Tracking */}
          <div className="bg-card rounded-lg border border-border p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">Track Your Order</h2>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-success rounded-full flex items-center justify-center">
                  <CheckCircle className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <div className="font-medium">Order Confirmed</div>
                  <div className="text-sm text-muted-foreground">Your order has been placed successfully</div>
                </div>
                <div className="text-sm text-muted-foreground">Just now</div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                  <Package className="h-5 w-5 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <div className="font-medium text-muted-foreground">Preparing for Dispatch</div>
                  <div className="text-sm text-muted-foreground">Your order is being prepared</div>
                </div>
                <div className="text-sm text-muted-foreground">Pending</div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                  <Truck className="h-5 w-5 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <div className="font-medium text-muted-foreground">Out for Delivery</div>
                  <div className="text-sm text-muted-foreground">Your order is on the way</div>
                </div>
                <div className="text-sm text-muted-foreground">Pending</div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                  <Home className="h-5 w-5 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <div className="font-medium text-muted-foreground">Delivered</div>
                  <div className="text-sm text-muted-foreground">Order delivered successfully</div>
                </div>
                <div className="text-sm text-muted-foreground">Pending</div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button onClick={() => navigate("/")} className="flex-1">
              Continue Shopping
            </Button>
            <Button variant="outline" onClick={() => navigate("/orders")} className="flex-1">
              View All Orders
            </Button>
          </div>

          {/* Additional Information */}
          <div className="mt-8 p-4 bg-secondary rounded-lg">
            <h3 className="font-medium mb-2">What's Next?</h3>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• You'll receive an email confirmation shortly</li>
              <li>• Track your order status in real-time</li>
              <li>• Get SMS updates on delivery progress</li>
              <li>• Rate and review your purchase after delivery</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
};

export default OrderConfirmation;
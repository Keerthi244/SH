// Razorpay Payment Integration Service

export interface PaymentOptions {
  amount: number; // Amount in paise (e.g., 49900 for ₹499)
  currency: string;
  email: string;
  phone: string;
  name: string;
  description: string;
  imageUrl?: string;
  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
  };
}

export interface PaymentResponse {
  success: boolean;
  transactionId?: string;
  orderId?: string;
  error?: string;
  message?: string;
}

// Initialize Razorpay script
export const loadRazorpayScript = (): Promise<boolean> => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

// Create Razorpay order (requires backend API call)
export const createRazorpayOrder = async (
  amount: number,
  currency: string = "INR"
): Promise<{ id: string; amount: number; currency: string } | null> => {
  try {
    // This should call your backend API to create an order
    // For development, we'll mock this
    const response = await fetch("/api/payments/create-order", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ amount, currency }),
    }).catch(() => null);

    if (!response || !response.ok) {
      console.warn("Backend order creation not available, using mock order");
      return {
        id: `order_${Date.now()}`,
        amount,
        currency,
      };
    }

    return await response.json();
  } catch (error) {
    console.error("Error creating order:", error);
    return null;
  }
};

// Process payment with Razorpay
export const processRazorpayPayment = async (options: PaymentOptions): Promise<PaymentResponse> => {
  try {
    // Load Razorpay script
    const scriptLoaded = await loadRazorpayScript();
    if (!scriptLoaded) {
      return {
        success: false,
        error: "Failed to load payment gateway",
        message: "Unable to initialize Razorpay. Please refresh and try again.",
      };
    }

    // Check if Razorpay is available
    if (!(window as any).Razorpay) {
      return {
        success: false,
        error: "Razorpay not available",
        message: "Payment gateway is not available. Please try again later.",
      };
    }

    // Create order
    const order = await createRazorpayOrder(options.amount, options.currency);
    if (!order) {
      return {
        success: false,
        error: "Failed to create order",
        message: "Unable to create payment order. Please try again.",
      };
    }

    // Configure Razorpay options
    const razorpayOptions = {
      key: process.env.REACT_APP_RAZORPAY_KEY || "rzp_test_1234567890abcd",
      amount: order.amount,
      currency: order.currency,
      order_id: order.id,
      name: "Shiksha NextGen",
      description: options.description,
      image: options.imageUrl || "/logo.png",
      prefill: {
        name: options.prefill?.name || options.name,
        email: options.prefill?.email || options.email,
        contact: options.prefill?.contact || options.phone,
      },
      theme: {
        color: "#2563eb",
      },
      handler: async (response: any) => {
        // Store payment details
        const paymentData = {
          orderId: response.razorpay_order_id,
          paymentId: response.razorpay_payment_id,
          signature: response.razorpay_signature,
          amount: options.amount,
          email: options.email,
          completedAt: new Date().toISOString(),
        };

        // Save to localStorage for frontend tracking
        localStorage.setItem("lastPayment", JSON.stringify(paymentData));

        // Verify payment on backend (optional)
        if (process.env.REACT_APP_API_URL) {
          try {
            const verifyResponse = await fetch("/api/payments/verify", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(paymentData),
            });

            if (!verifyResponse.ok) {
              console.warn("Payment verification failed on backend");
            }
          } catch (error) {
            console.warn("Could not verify payment on backend:", error);
          }
        }

        return {
          success: true,
          transactionId: response.razorpay_payment_id,
          orderId: response.razorpay_order_id,
          message: "Payment completed successfully",
        };
      },
      modal: {
        ondismiss: () => {
          return {
            success: false,
            error: "Payment cancelled",
            message: "You cancelled the payment. Please try again to proceed.",
          };
        },
      },
    };

    // Open Razorpay checkout
    return new Promise((resolve) => {
      const razorpay = new (window as any).Razorpay(razorpayOptions);
      razorpay.open();

      // Override the success handler to resolve the promise
      const originalHandler = razorpayOptions.handler;
      razorpayOptions.handler = (response: any) => {
        const result = originalHandler(response);
        resolve({
          success: true,
          transactionId: response.razorpay_payment_id,
          orderId: response.razorpay_order_id,
          message: "Payment completed successfully",
        });
      };

      razorpay.on("payment.failed", (response: any) => {
        resolve({
          success: false,
          error: response.error.code,
          message: response.error.description || "Payment failed. Please try again.",
        });
      });
    });
  } catch (error) {
    console.error("Payment error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
      message: "An error occurred during payment processing.",
    };
  }
};

// Check if payment has been completed
export const checkPaymentStatus = (): boolean => {
  try {
    const payment = localStorage.getItem("lastPayment");
    if (!payment) return false;

    const paymentData = JSON.parse(payment);
    // Check if payment is recent (within last 1 hour)
    const paymentTime = new Date(paymentData.completedAt).getTime();
    const currentTime = new Date().getTime();
    const oneHour = 60 * 60 * 1000;

    return currentTime - paymentTime < oneHour;
  } catch (error) {
    console.error("Error checking payment status:", error);
    return false;
  }
};

// Get last payment details
export const getLastPaymentDetails = () => {
  try {
    const payment = localStorage.getItem("lastPayment");
    return payment ? JSON.parse(payment) : null;
  } catch (error) {
    console.error("Error retrieving payment details:", error);
    return null;
  }
};

// Clear payment history
export const clearPaymentHistory = () => {
  localStorage.removeItem("lastPayment");
};

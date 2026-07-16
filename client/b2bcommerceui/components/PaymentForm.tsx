// import { PaymentFormInputs, paymentFormSchema } from "@/app/type";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { ArrowRight, ShoppingCart } from "lucide-react";
// import Image from "next/image";
// import { useRouter } from "next/navigation";
// import { SubmitHandler, useForm } from "react-hook-form";

// const PaymentForm = () => {
//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm<PaymentFormInputs>({
//     resolver: zodResolver(paymentFormSchema),
//   });

//   const router = useRouter();

//   const handlePaymentForm: SubmitHandler<PaymentFormInputs> = (data) => {

//   };

//   return (
//     <form
//       className="flex flex-col gap-4"
//       onSubmit={handleSubmit(handlePaymentForm)}
//     >
//       <div className="flex flex-col gap-1">
//         <label htmlFor="cardHolder" className="text-xs text-gray-500 font-medium">
//           Name on card
//         </label>
//         <input
//           className="border-b border-gray-200 py-2 outline-none text-sm"
//           type="text"
//           id="cardHolder"
//           placeholder="John Doe"
//           {...register("cardHolder")}
//         />
//         {errors.cardHolder && (
//           <p className="text-xs text-red-500">{errors.cardHolder.message}</p>
//         )}
//       </div>
//       <div className="flex flex-col gap-1">
//         <label htmlFor="cardNumber" className="text-xs text-gray-500 font-medium">
//           Card Number
//         </label>
//         <input
//           className="border-b border-gray-200 py-2 outline-none text-sm"
//           type="text"
//           id="cardNumber"
//           placeholder="123456789123"
//           {...register("cardNumber")}
//         />
//         {errors.cardNumber && (
//           <p className="text-xs text-red-500">{errors.cardNumber.message}</p>
//         )}
//       </div>
//       <div className="flex flex-col gap-1">
//         <label htmlFor="expirationDate" className="text-xs text-gray-500 font-medium">
//           Expiration Date
//         </label>
//         <input
//           className="border-b border-gray-200 py-2 outline-none text-sm"
//           type="text"
//           id="expirationDate"
//           placeholder="01/32"
//           {...register("expirationDate")}
//         />
//         {errors.expirationDate && (
//           <p className="text-xs text-red-500">{errors.expirationDate.message}</p>
//         )}
//       </div>
//       <div className="flex flex-col gap-1">
//         <label htmlFor="cvv" className="text-xs text-gray-500 font-medium">
//           CVV
//         </label>
//         <input
//           className="border-b border-gray-200 py-2 outline-none text-sm"
//           type="text"
//           id="cvv"
//           placeholder="123"
//           {...register("cvv")}
//         />
//         {errors.cvv && (
//           <p className="text-xs text-red-500">{errors.cvv.message}</p>
//         )}
//       </div>
//       <div className='flex items-center gap-2 mt-4'>
//         <Image src="/klarna.png" alt="klarna" width={50} height={25} className="rounded-md"/>
//         <Image src="/cards.png" alt="cards" width={50} height={25} className="rounded-md"/>
//         <Image src="/stripe.png" alt="stripe" width={50} height={25} className="rounded-md"/>
//       </div>
//       <button
//         type="submit"
//         className="w-full bg-gray-800 hover:bg-gray-900 transition-all duration-300 text-white p-2 rounded-lg cursor-pointer flex items-center justify-center gap-2"
//       >
//         Checkout
//         <ShoppingCart className="w-3 h-3" />
//       </button>
//     </form>
//   );
// };

// export default PaymentForm;

"use client";

import { publicApi } from "@/lib/api/publicApi";
import useCartStore from "@/store/cartStores";
import { useCheckoutStore } from "@/store/useCheckoutStore";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { ShoppingCart } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";
import { useProtectedApi } from "@/lib/api/protectedApi";
import { UserResponse } from "@/app/type";

export default function PaymentForm() {
  const stripe = useStripe();
  const elements = useElements();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const { cart, clearCart } = useCartStore();
  const { resetCheckout } = useCheckoutStore();
  const { protectedGet } = useProtectedApi();

  type OrderResponse = {
      message: string;
      orderNumber: string;
    };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    if (!cardComplete) {
      setCardError("Please enter complete card details");
      return;
    }

    if (!cardHolder.trim()) {
      setCardNameError("Cardholder name is required");
      return;
    }

    if (cardNameError) return;

    setLoading(true);

    const cartAmount = Math.round(
      cart.reduce((acc, item) => acc + item.price * item.quantity, 0) * 100,
    );

    type PaymentResponse = {
      clientSecret: string;
    };

    

    const res = await publicApi.post<PaymentResponse>("payment/create-intent", {
      amount: cartAmount,
    });

    if (!res.error && res.data) {
      const data = res.data;

      // 2️⃣ Confirm payment with Stripe
      const result = await stripe.confirmCardPayment(data.clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement)!,
        },
      });

      if (result.error) {
        toast.error(result.error.message);
      } else {
        const orderResponse = await placeOrder();
        clearCart();
        resetCheckout();
        toast.success("Payment successful!");
        router.push(`/orderconfirmation?ordernumber=${orderResponse.data?.orderNumber}`, { scroll: false });
      }

      setLoading(false);
    } else {
      toast.error("Payment not successful, please try after sometime.");
    }
  };

  const placeOrder = async () => {
    const res = await protectedGet<UserResponse>("/user/profile");
    const payload = {
      userId: res.data?.id, // Replace with actual user ID
      items: cart.map((item) => ({
        productId: item.id.toString(),
        quantity: item.quantity,
        price: item.price,
      })),
    };

    

    console.log("Order Payload:", payload);
    return await publicApi.post<OrderResponse>(
      "/orders/create",
      payload,
    );

    // const data = await res.json();

    // alert("Order Created: " + data.orderNumber);
  };

  const CARD_ELEMENT_OPTIONS = {
    style: {
      base: {
        fontSize: "16px",
        color: "#1f2937", // gray-800
        fontFamily: "Inter, system-ui, sans-serif",
        "::placeholder": {
          color: "#9ca3af", // gray-400
        },
        iconColor: "#16a34a", // green-600
      },
      invalid: {
        color: "#dc2626", // red-600
        iconColor: "#dc2626",
      },
    },
  };

  const [cardError, setCardError] = useState<string | null>(null);
  const [cardComplete, setCardComplete] = useState(false);

  const [cardHolder, setCardHolder] = useState("");
  const [cardNameError, setCardNameError] = useState<string | null>(null);

  const handleCardChange = (event: any) => {
    setCardComplete(event.complete);

    if (event.error) {
      setCardError(event.error.message);
    } else {
      setCardError(null);
    }
  };

  const handleCardNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCardHolder(value);

    if (!value.trim()) {
      setCardNameError("Cardholder name is required");
    } else if (value.trim().length < 3) {
      setCardNameError("Name must be at least 3 characters");
    } else if (!/^[a-zA-Z\s]+$/.test(value)) {
      setCardNameError("Name must contain only letters");
    } else {
      setCardNameError(null);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="border border-gray-300 rounded-lg px-4 py-3 focus-within:ring-2 focus-within:ring-green-500 focus-within:border-green-500 transition duration-200">
        <p className="mb-5  font-semibold">Card Details</p>
        <div className="flex flex-wrap gap-4 mb-1">
          <label
            htmlFor="cardHolder"
            className="text-lg text-bold text-gray-500 font-medium"
          >
            Name on card
          </label>
          <input
            className="border-b border-gray-200 py-2 outline-none text-lg"
            type="text"
            id="cardHolder"
            placeholder="John Doe"
            onChange={handleCardNameChange}
          />
          {cardNameError && (
            <p className="text-sm text-red-500">{cardNameError}</p>
          )}
        </div>
        <div className="mt-4">
          <CardElement
            options={CARD_ELEMENT_OPTIONS}
            onChange={handleCardChange}
          />
          {/* Error Message */}
          {cardError && <p className="text-sm text-red-500">{cardError}</p>}
          <div className="flex items-center gap-2 mt-4">
            <Image
              src="/klarna.png"
              alt="klarna"
              width={50}
              height={25}
              className="rounded-md"
            />
            <Image
              src="/cards.png"
              alt="cards"
              width={50}
              height={25}
              className="rounded-md"
            />
            <Image
              src="/stripe.png"
              alt="stripe"
              width={50}
              height={25}
              className="rounded-md"
            />
          </div>
          <p className="text-gray-500 text-xs mt-3">
            By clicking Pay Now, you agree to our{" "}
            <span className="underline hover:text-black">
              Terms & Conditions
            </span>{" "}
            and{" "}
            <span className="underline hover:text-black">Privacy Policy</span>.
            You authorize us to charge your selected payment method for the
            total amount shown. All sales are subject to our return and{" "}
            <span className="underline hover:text-black">Refund Policies</span>.
          </p>
        </div>
        <div className="mt-4">
          <button
            disabled={!stripe || !cardComplete || loading}
            type="submit"
            className="w-full bg-gray-800 hover:bg-gray-900  transition-all duration-300 text-white p-2 rounded-lg cursor-pointer flex items-center justify-center gap-2"
          >
            {loading ? "Processing..." : "Pay"}
            <ShoppingCart className="w-3 h-3" />
          </button>
        </div>
      </div>
    </form>
  );
}

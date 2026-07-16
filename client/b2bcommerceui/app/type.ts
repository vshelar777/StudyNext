import {z} from "zod";

export type ProductType = {
  id: string | number;
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  sizes: string[];
  colors: string[];
  images: Record<string, string>;
};

export type ProductsType = ProductType [];

export type CartItemType = ProductType & {
    quantity : number,
    selectedSize : string,
    selectedColor : string
}

export type CartItemsType = CartItemType[];

export const shippingFormSchema = z.object({
    name: z.string().min(1,"Name is required"),
    email: z.email().min(1,"Email is required"),
    phone : z.string().min(7,"Phone number should be min 7 digits")
    .max(10,"Phone number should be max 10 digits")
    .regex(/^\d+$/,"Phone number should be number"),
    address : z.string().min(1,"Address is required"),
    city : z.string().min(1,"City is required")  
});

export type ShippingFormInputs = z.infer<typeof shippingFormSchema>;

export const paymentFormSchema = z.object({
  cardHolder: z.string().min(1, "Card holder is required!"),
  cardNumber: z
    .string()
    .min(16, "Card Number is required!")
    .max(16, "Card Number is required!"),
  expirationDate: z
    .string()
    .regex(
      /^(0[1-9]|1[0-2])\/\d{2}$/,
      "Expiration date must be in MM/YY format!"
    ),
  cvv: z.string().min(3, "CVV is required!").max(3, "CVV is required!"),
});

export type PaymentFormInputs = z.infer<typeof paymentFormSchema>;

export type CartStoreStateType = {
  cart: CartItemsType;
  hasHydrated: boolean;
};

export type CartStoreActionsType = {
  addToCart: (product: CartItemType) => void;
  removeFromCart: (product: CartItemType) => void;
  clearCart: () => void;
};

export const registerFormSchema = z.object({
    fname: z.string().min(1,"First Name is required"),
    lname: z.string().min(1,"Last Name is required"),
    email: z.email().min(1,"Email is required"),
    password: z.string().min(1,"password is required"),
    confirmPassword: z.string().min(1,"confirm password is required"),
    phone : z.string().min(7,"Phone number should be min 7 digits")
    .max(10,"Phone number should be max 10 digits")
    .regex(/^\d+$/,"Phone number should be number"),
    address : z.string().min(1,"Address is required"),
    city : z.string().min(1,"City is required")      
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"], // 👈 error will show under confirmPassword field
  });

export type RegiterFormInputs = z.infer<typeof registerFormSchema>;

export type ApiResponse<T> = {
  data: T | null;
  status: number;
  error: boolean;
  message: string;
};

export const categorySchema = z.object({
  name: z.string().min(3, "Category name must be at least 3 characters"),
  description: z.string().min(5, "Description must be at least 5 characters"),
  sizes: z.array(z.string()).min(1, "Select at least one size"),
  // icon: z
  //   .any()
  //   .refine((file) => file instanceof File, "Icon file is required"),
  icon: z
    .string()
    .min(1, "Icon is required")
    .refine((val) => val.startsWith("data:image"), {
      message: "Icon must be a valid image file",
    }),
  slug: z.string().min(3, "Slug name must be at least 3 characters"),
});
export type CategoryFormInputs = z.infer<typeof categorySchema>;

export type Category={
  name:string,
    icon: string,
    slug: string
}

export type AdminAPIRes = {
        message: string;
      };

export type UserResponse = {
  fname: string;
  lname: string;
  email: string;
  id: string;
  role: string;
  phone: string;
  address: string;
  city: string;
}




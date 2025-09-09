@@ .. @@
 export interface Booking {
   id: string;
+  userId?: string;
+  serviceId: string;
+  barberId: string;
   customerName: string;
+  customerEmail: string;
   customerPhone: string;
-  service: string;
-  barber: string;
   bookingDate: string;
   bookingTime: string;
-  message: string;
+  notes?: string;
   status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
+  totalPrice: number;
+  paymentStatus?: 'pending' | 'paid' | 'refunded';
   createdAt: string;
+  updatedAt?: string;
 }
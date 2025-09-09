@@ .. @@
 export interface User {
   id: string;
   name: string;
   email: string;
   phone?: string;
-  role: 'customer' | 'admin';
+  role: 'customer' | 'admin' | 'barber';
   loyaltyPoints?: number;
+  avatar?: string;
+  isActive?: boolean;
+  lastLogin?: string;
+  createdAt: string;
+  updatedAt?: string;
 }

 export const demoUsers: User[] = [
   {
     id: '1',
     name: 'Admin User',
     email: 'admin@barbershop.com',
     phone: '0901234567',
     role: 'admin',
+    isActive: true,
+    createdAt: '2024-01-01T00:00:00.000Z',
   },
   {
     id: '2',
     name: 'Nguyễn Văn An',
     email: 'customer@example.com',
     phone: '0912345678',
     role: 'customer',
     loyaltyPoints: 150,
+    isActive: true,
+    createdAt: '2024-02-01T00:00:00.000Z',
   },
   {
     id: '3',
     name: 'Trần Thị Lan',
     email: 'lan.tran@email.com',
     phone: '0923456789',
     role: 'customer',
     loyaltyPoints: 75,
+    isActive: true,
+    createdAt: '2024-03-01T00:00:00.000Z',
   },
+];
+
+export interface Booking {
+  id: string;
+  userId?: string;
+  serviceId: string;
+  barberId: string;
+  customerName: string;
+  customerEmail: string;
+  customerPhone: string;
+  bookingDate: string;
+  bookingTime: string;
+  notes?: string;
+  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
+  totalPrice: number;
+  paymentStatus: 'pending' | 'paid' | 'refunded';
+  createdAt: string;
+  updatedAt?: string;
+}
+
+export interface Service {
+  id: string;
+  name: string;
+  description: string;
+  price: number;
+  duration: number;
+  category: string;
+  image?: string;
+  isPopular: boolean;
+  isActive: boolean;
+  features?: string[];
+  createdAt: string;
+  updatedAt?: string;
+}
+
+export interface Barber {
+  id: string;
+  name: string;
+  bio?: string;
+  experience: string;
+  rating: number;
+  image: string;
+  specialties?: string[];
+  isAvailable: boolean;
+  phone?: string;
+  email?: string;
+  createdAt: string;
+  updatedAt?: string;
+}
+
+// Demo data với cấu trúc khớp backend
+export const demoBookings: Booking[] = [
+  {
+    id: 'booking-1',
+    userId: '2',
+    serviceId: 'service-1',
+    barberId: 'barber-1',
+    customerName: 'Nguyễn Văn An',
+    customerEmail: 'customer@example.com',
+    customerPhone: '0912345678',
+    bookingDate: '2024-12-15',
+    bookingTime: '14:00',
+    notes: 'Muốn cắt tóc ngắn',
+    status: 'confirmed',
+    totalPrice: 450000,
+    paymentStatus: 'pending',
+    createdAt: '2024-12-01T10:00:00.000Z'
+  }
+];
+
+export const demoServices: Service[] = [
+  {
+    id: 'service-1',
+    name: 'Cắt Tóc Classic',
+    description: 'Kiểu cắt tóc truyền thống với kỹ thuật chuyên nghiệp',
+    price: 450000,
+    duration: 30,
+    category: 'Cắt tóc',
+    isPopular: false,
+    isActive: true,
+    features: ['Tư vấn kiểu tóc', 'Cắt tóc chuyên nghiệp', 'Gội đầu massage', 'Tạo kiểu cơ bản'],
+    createdAt: '2024-12-01T00:00:00.000Z'
+  }
+];
+
+export const demoBarbers: Barber[] = [
+  {
+    id: 'barber-1',
+    name: 'Nguyễn Minh Tuấn',
+    bio: 'Chuyên gia cắt tóc với 8 năm kinh nghiệm',
+    experience: '8 năm kinh nghiệm',
+    rating: 4.9,
+    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face',
+    specialties: ['Cắt tóc hiện đại', 'Fade cuts', 'Styling'],
+    isAvailable: true,
+    phone: '0901111111',
+    email: 'tuan@barbershop.com',
+    createdAt: '2024-12-01T00:00:00.000Z'
+  }
 ];
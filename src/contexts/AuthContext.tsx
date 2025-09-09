@@ .. @@
 interface User {
   id: string;
   name: string;
   email: string;
-  role?: string;
+  phone?: string;
+  role: 'customer' | 'admin' | 'barber';
+  loyaltyPoints?: number;
+  avatar?: string;
+  isActive?: boolean;
+  lastLogin?: string;
+  createdAt: string;
+  updatedAt: string;
 }

 interface AuthContextType {
   user: User | null;
   isLoading: boolean;
   login: (email: string, password: string) => Promise<boolean>;
-  register: (name: string, email: string, password: string, phone?: string) => Promise<void>;
+  register: (userData: {
+    name: string;
+    email: string;
+    password: string;
+    phone?: string;
+    role?: 'customer' | 'admin';
+  }) => Promise<boolean>;
   logout: () => void;
   isAuthenticated: boolean;
 }
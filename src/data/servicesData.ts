@@ .. @@
 export interface Service {
   id: string;
   name: string;
   description: string;
   price: number;
   duration: number;
   category?: string;
+  image?: string;
+  isPopular?: boolean;
+  isActive?: boolean;
+  features?: string[]; // JSON field from backend
   icon: LucideIcon;
-  features: string[];
-  popular?: boolean;
   color?: string;
-  image?: string;
 }
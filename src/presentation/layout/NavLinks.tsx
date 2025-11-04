import {
  BarChart3,
  Bell,
  Contact,
  CreditCard,
  Package,
  Settings,
  ShoppingCart,
  Tags,
  Users,
  Wallet,
} from "lucide-react";

export const NavLinksItems = [
  { title: "Dashboard", href: "/dashboard", icon: BarChart3 },
  { title: "Produits", href: "/dashboard/products", icon: Package },
  { title: "Catégories", href: "/dashboard/categories", icon: Tags },
  { title: "Commandes", href: "/dashboard/orders", icon: ShoppingCart },
  { title: "Clients", href: "/dashboard/customers", icon: Users },
  { title: "Paiements", href: "/dashboard/payments", icon: Wallet },
  { title: "Notifications", href: "/dashboard/notifications", icon: Bell },
  {
    title: "Transactions",
    href: "/dashboard/payments/transactions",
    icon: CreditCard,
  },

  { title: "Partenaire", href: "/dashboard/partners", icon: Contact },
  { title: "Paramètres", href: "/dashboard/settings", icon: Settings },
];

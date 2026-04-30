export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  price: number;
  image?: string;
  /** Tags such as 'spicy', 'vegan', 'bestseller'. */
  tags?: string[];
}

export interface MenuCategory {
  id: string;
  name: string;
  items: MenuItem[];
}

export interface MenuData {
  heading?: string;
  subheading?: string;
  categories: MenuCategory[];
}

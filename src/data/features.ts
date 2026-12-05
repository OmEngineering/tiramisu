export interface Highlight {
  id: string;
  title: string;
  description: string;
  icon: 'chef-hat' | 'leaf' | 'layers' | 'heart';
}

/** "Why Choose Us" — kept simple and honest. */
export const HIGHLIGHTS: Highlight[] = [
  {
    id: 'homemade',
    title: 'Homemade Preparation',
    description: 'Our tiramisu is a homemade dessert, prepared at home with care.',
    icon: 'chef-hat',
  },
  {
    id: 'vegetarian',
    title: 'Vegetarian Desserts',
    description: 'Every dessert on our menu is vegetarian, so choosing is easy.',
    icon: 'leaf',
  },
  {
    id: 'flavours',
    title: 'Four Delicious Flavours',
    description: 'Classic, Biscoff, Chocolate and Oreo tiramisu — a simple menu to choose from.',
    icon: 'layers',
  },
  {
    id: 'care',
    title: 'Made With Care',
    description: 'We care about every serving and every order that leaves our kitchen.',
    icon: 'heart',
  },
];

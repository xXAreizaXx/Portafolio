import ShoppingCart from '@lucide/astro/icons/shopping-cart';
import ShoppingBag from '@lucide/astro/icons/shopping-bag';
import Blocks from '@lucide/astro/icons/blocks';
import ChefHat from '@lucide/astro/icons/chef-hat';
import Landmark from '@lucide/astro/icons/landmark';
import Store from '@lucide/astro/icons/store';
import Boxes from '@lucide/astro/icons/boxes';
import HeartPulse from '@lucide/astro/icons/heart-pulse';
import Shirt from '@lucide/astro/icons/shirt';
import Warehouse from '@lucide/astro/icons/warehouse';
import FilePen from '@lucide/astro/icons/file-pen';
import Truck from '@lucide/astro/icons/truck';
import AudioLines from '@lucide/astro/icons/audio-lines';
import Newspaper from '@lucide/astro/icons/newspaper';
import CreditCard from '@lucide/astro/icons/credit-card';
import Package from '@lucide/astro/icons/package';
import Rocket from '@lucide/astro/icons/rocket';
import Smartphone from '@lucide/astro/icons/smartphone';
import HandCoins from '@lucide/astro/icons/hand-coins';
import Layers from '@lucide/astro/icons/layers';

/** Íconos disponibles para los proyectos (clave = valor del campo `icon` en el JSON). */
export const projectIcons = {
  'shopping-cart': ShoppingCart,
  'shopping-bag': ShoppingBag,
  blocks: Blocks,
  'chef-hat': ChefHat,
  landmark: Landmark,
  store: Store,
  boxes: Boxes,
  'heart-pulse': HeartPulse,
  shirt: Shirt,
  warehouse: Warehouse,
  'file-pen': FilePen,
  truck: Truck,
  'audio-lines': AudioLines,
  newspaper: Newspaper,
  'credit-card': CreditCard,
  package: Package,
  rocket: Rocket,
  smartphone: Smartphone,
  'hand-coins': HandCoins,
  layers: Layers,
} as const;

export type ProjectIconName = keyof typeof projectIcons;
export const projectIconNames = Object.keys(projectIcons) as [
  ProjectIconName,
  ...ProjectIconName[],
];

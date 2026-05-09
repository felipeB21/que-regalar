import {
  FavouriteIcon,
  UserGroup02Icon,
  UserIcon,
  WorkIcon,
} from "@hugeicons/core-free-icons";

export const recipientCategories = [
  {
    id: "family",
    label: "Familia",
    icon: UserGroup02Icon,
  },
  {
    id: "friends",
    label: "Amigos",
    icon: UserIcon,
  },
  {
    id: "work",
    label: "Trabajo",
    icon: WorkIcon,
  },
  {
    id: "partner",
    label: "Pareja",
    icon: FavouriteIcon,
  },
];

export const relations = [
  {
    id: "mom",
    label: "Mamá",
    category: "family",
    gender: "female",
  },

  {
    id: "dad",
    label: "Papá",
    category: "family",
    gender: "male",
  },

  {
    id: "brother",
    label: "Hermano",
    category: "family",
    gender: "male",
  },

  {
    id: "sister",
    label: "Hermana",
    category: "family",
    gender: "female",
  },

  {
    id: "grandfather",
    label: "Abuelo",
    category: "family",
    gender: "male",
  },

  {
    id: "grandmother",
    label: "Abuela",
    category: "family",
    gender: "female",
  },

  {
    id: "uncle",
    label: "Tio",
    category: "family",
    gender: "male",
  },

  {
    id: "aunt",
    label: "Tia",
    category: "family",
    gender: "female",
  },

  {
    id: "cousin",
    label: "Primo",
    category: "family",
    gender: "male",
  },

  {
    id: "cousin-female",
    label: "Prima",
    category: "family",
    gender: "female",
  },
];

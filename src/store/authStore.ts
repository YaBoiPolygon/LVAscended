import { create } from "zustand";
import { persist } from "zustand/middleware";
import { User, AttributeType, Attribute, Activity } from "../types";
import { mockUsers } from "../utils/mockData";
import { calculateXpRequired } from "../utils/levelCalculator";

const initialAttributes = (): Attribute[] => [
  {
    type: "knowledge",
    name: "Knowledge",
    level: 1,
    xpCurrent: 0,
    xpRequired: 100,
    color: "#4F86F7",
    icon: "book",
    subAttributes: [
      {
        name: "academic",
        level: 1,
        description: "Academic knowledge and formal education",
        xpCurrent: 0,
        xpRequired: 100,
      },
      {
        name: "practical",
        level: 1,
        description: "Practical skills and applied knowledge",
        xpCurrent: 0,
        xpRequired: 100,
      },
      {
        name: "world",
        level: 1,
        description: "Understanding of the world and current events",
        xpCurrent: 0,
        xpRequired: 100,
      },
    ],
  },
  {
    type: "intelligence",
    name: "Intelligence",
    level: 1,
    xpCurrent: 0,
    xpRequired: 100,
    color: "#A64AC9",
    icon: "brain",
    subAttributes: [
      {
        name: "creativity",
        level: 1,
        description: "Creative thinking and problem solving",
        xpCurrent: 0,
        xpRequired: 100,
      },
      {
        name: "social",
        level: 1,
        description: "Social intelligence and emotional understanding",
        xpCurrent: 0,
        xpRequired: 100,
      },
      {
        name: "analytical",
        level: 1,
        description: "Analytical thinking and logical reasoning",
        xpCurrent: 0,
        xpRequired: 100,
      },
      {
        name: "foresight",
        level: 1,
        description: "Anticipation and strategic planning",
        xpCurrent: 0,
        xpRequired: 100,
      },
      {
        name: "influence",
        level: 1,
        description: "Ability to influence and persuade others",
        xpCurrent: 0,
        xpRequired: 100,
      },
    ],
  },
  {
    type: "strength",
    name: "Strength",
    level: 1,
    xpCurrent: 0,
    xpRequired: 100,
    color: "#F45B69",
    icon: "dumbbell",
    subAttributes: [
      {
        name: "power",
        level: 1,
        description: "Raw physical strength",
        xpCurrent: 0,
        xpRequired: 100,
      },
      {
        name: "endurance",
        level: 1,
        description: "Physical stamina and endurance",
        xpCurrent: 0,
        xpRequired: 100,
      },
      {
        name: "agility",
        level: 1,
        description: "Speed, flexibility and coordination",
        xpCurrent: 0,
        xpRequired: 100,
      },
      {
        name: "durability",
        level: 1,
        description: "Resistance to injury and quick recovery",
        xpCurrent: 0,
        xpRequired: 100,
      },
    ],
  },
  {
    type: "health",
    name: "Health",
    level: 1,
    xpCurrent: 0,
    xpRequired: 100,
    color: "#17B978",
    icon: "heart",
    subAttributes: [
      {
        name: "physical",
        level: 1,
        description: "Physical health and wellbeing",
        xpCurrent: 0,
        xpRequired: 100,
      },
      {
        name: "mental",
        level: 1,
        description: "Mental health and emotional stability",
        xpCurrent: 0,
        xpRequired: 100,
      },
      {
        name: "nutrition",
        level: 1,
        description: "Diet and nutritional habits",
        xpCurrent: 0,
        xpRequired: 100,
      },
      {
        name: "sleep",
        level: 1,
        description: "Quality and quantity of sleep",
        xpCurrent: 0,
        xpRequired: 100,
      },
      {
        name: "balance",
        level: 1,
        description: "Work-life balance and stress management",
        xpCurrent: 0,
        xpRequired: 100,
      },
    ],
  },
];

const DEMO_USER_ID = "demo-explorer";

const createDemoUser = (): User => ({
  id: DEMO_USER_ID,
  username: "demo_explorer",
  email: "demo@lvascended.app",
  displayName: "Demo Explorer",
  profileImage: "https://i.pravatar.cc/300?img=15",
  bio: "Exploring LVAscended — balancing deep work, strength training, and mindful recovery.",
  level: 4,
  joinDate: new Date(Date.now() - 14 * 86400000),
  lastActive: new Date(),
  streakDays: 7,
  attributes: [
    {
      type: "knowledge",
      name: "Knowledge",
      level: 5,
      xpCurrent: 120,
      xpRequired: calculateXpRequired(5),
      color: "#4F86F7",
      icon: "book",
      subAttributes: [
        {
          name: "academic",
          level: 5,
          description: "Academic knowledge and formal education",
          xpCurrent: 110,
          xpRequired: calculateXpRequired(5),
        },
        {
          name: "practical",
          level: 5,
          description: "Practical skills and applied knowledge",
          xpCurrent: 95,
          xpRequired: calculateXpRequired(5),
        },
        {
          name: "world",
          level: 4,
          description: "Understanding of the world and current events",
          xpCurrent: 60,
          xpRequired: calculateXpRequired(4),
        },
      ],
    },
    {
      type: "intelligence",
      name: "Intelligence",
      level: 4,
      xpCurrent: 90,
      xpRequired: calculateXpRequired(4),
      color: "#A64AC9",
      icon: "brain",
      subAttributes: [
        {
          name: "creativity",
          level: 5,
          description: "Creative thinking and problem solving",
          xpCurrent: 80,
          xpRequired: calculateXpRequired(5),
        },
        {
          name: "social",
          level: 4,
          description: "Social intelligence and emotional understanding",
          xpCurrent: 55,
          xpRequired: calculateXpRequired(4),
        },
        {
          name: "analytical",
          level: 5,
          description: "Analytical thinking and logical reasoning",
          xpCurrent: 120,
          xpRequired: calculateXpRequired(5),
        },
        {
          name: "foresight",
          level: 4,
          description: "Anticipation and strategic planning",
          xpCurrent: 40,
          xpRequired: calculateXpRequired(4),
        },
        {
          name: "influence",
          level: 3,
          description: "Ability to influence and persuade others",
          xpCurrent: 70,
          xpRequired: calculateXpRequired(3),
        },
      ],
    },
    {
      type: "strength",
      name: "Strength",
      level: 4,
      xpCurrent: 75,
      xpRequired: calculateXpRequired(4),
      color: "#F45B69",
      icon: "dumbbell",
      subAttributes: [
        {
          name: "power",
          level: 4,
          description: "Raw physical strength",
          xpCurrent: 90,
          xpRequired: calculateXpRequired(4),
        },
        {
          name: "endurance",
          level: 4,
          description: "Physical stamina and endurance",
          xpCurrent: 110,
          xpRequired: calculateXpRequired(4),
        },
        {
          name: "agility",
          level: 3,
          description: "Speed, flexibility and coordination",
          xpCurrent: 65,
          xpRequired: calculateXpRequired(3),
        },
        {
          name: "durability",
          level: 4,
          description: "Resistance to injury and quick recovery",
          xpCurrent: 50,
          xpRequired: calculateXpRequired(4),
        },
      ],
    },
    {
      type: "health",
      name: "Health",
      level: 4,
      xpCurrent: 140,
      xpRequired: calculateXpRequired(4),
      color: "#17B978",
      icon: "heart",
      subAttributes: [
        {
          name: "physical",
          level: 5,
          description: "Physical health and wellbeing",
          xpCurrent: 85,
          xpRequired: calculateXpRequired(5),
        },
        {
          name: "mental",
          level: 4,
          description: "Mental health and emotional stability",
          xpCurrent: 105,
          xpRequired: calculateXpRequired(4),
        },
        {
          name: "nutrition",
          level: 4,
          description: "Diet and nutritional habits",
          xpCurrent: 70,
          xpRequired: calculateXpRequired(4),
        },
        {
          name: "sleep",
          level: 4,
          description: "Quality and quantity of sleep",
          xpCurrent: 60,
          xpRequired: calculateXpRequired(4),
        },
        {
          name: "balance",
          level: 4,
          description: "Work-life balance and stress management",
          xpCurrent: 80,
          xpRequired: calculateXpRequired(4),
        },
      ],
    },
  ],
  friends: ["1", "2"],
  isOnline: true,
});

const createDemoActivities = (): Activity[] => {
  const now = Date.now();
  const day = 86400000;
  return [
    {
      id: "demo-act-1",
      userId: DEMO_USER_ID,
      attributeType: "knowledge",
      subAttributeName: "academic",
      description: "Studied TypeScript Generics & Architecture (25m)",
      xpGained: 50,
      timestamp: new Date(now - 2 * 3600 * 1000),
    },
    {
      id: "demo-act-2",
      userId: DEMO_USER_ID,
      attributeType: "strength",
      subAttributeName: "endurance",
      description: "5km morning tempo run",
      xpGained: 70,
      timestamp: new Date(now - 1 * day),
    },
    {
      id: "demo-act-3",
      userId: DEMO_USER_ID,
      attributeType: "intelligence",
      subAttributeName: "analytical",
      description: "Solved systems design & logic challenges",
      xpGained: 60,
      timestamp: new Date(now - 2 * day),
    },
    {
      id: "demo-act-4",
      userId: DEMO_USER_ID,
      attributeType: "health",
      subAttributeName: "mental",
      description: "20-minute guided breathwork & mindfulness",
      xpGained: 40,
      timestamp: new Date(now - 3 * day),
    },
    {
      id: "demo-act-5",
      userId: DEMO_USER_ID,
      attributeType: "knowledge",
      subAttributeName: "practical",
      description: "Built interactive dashboard prototype (45m)",
      xpGained: 90,
      timestamp: new Date(now - 4 * day),
    },
    {
      id: "demo-act-6",
      userId: DEMO_USER_ID,
      attributeType: "strength",
      subAttributeName: "power",
      description: "Compound strength & kettlebell circuit",
      xpGained: 80,
      timestamp: new Date(now - 5 * day),
    },
    {
      id: "demo-act-7",
      userId: DEMO_USER_ID,
      attributeType: "health",
      subAttributeName: "nutrition",
      description: "High-protein meal prep for the week",
      xpGained: 50,
      timestamp: new Date(now - 6 * day),
    },
  ];
};

const seededCredentials: Record<string, string> = {
  "alex@example.com": "demo123",
  "maria@example.com": "demo123",
  "sam@example.com": "demo123",
  "demo@lvascended.app": "demo123",
};

interface AuthState {
  user: User | null;
  users: User[];
  activities: Activity[];
  credentials: Record<string, string>;
  isLoggedIn: boolean;
  hasCompletedAssessment: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  loginAsDemo: () => void;
  register: (username: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateUserAttributes: (attributes: Attribute[]) => void;
  addXp: (
    attributeType: AttributeType,
    subAttributeName: string | null,
    amount: number,
    description?: string
  ) => void;
  setHasCompletedAssessment: (value: boolean) => void;
  updateUser: (userData: Partial<User>) => void;
  getUsers: () => User[];
  addFriend: (userId: string) => void;
  removeFriend: (userId: string) => void;
  getUserById: (userId: string) => User | undefined;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      users: [...mockUsers],
      activities: [],
      credentials: { ...seededCredentials },
      isLoggedIn: false,
      hasCompletedAssessment: false,

      login: async (email, password) => {
        const normalizedEmail = email.trim().toLowerCase();
        const { users, credentials } = get();
        const foundUser = users.find((u) => u.email.toLowerCase() === normalizedEmail);

        if (!foundUser) {
          return false;
        }

        const expectedPassword = credentials[normalizedEmail];
        if (expectedPassword !== undefined && expectedPassword !== password) {
          return false;
        }

        if (expectedPassword === undefined && !password) {
          return false;
        }

        const loggedInUser = { ...foundUser, isOnline: true, lastActive: new Date() };
        set({
          user: loggedInUser,
          users: users.map((u) => (u.id === loggedInUser.id ? loggedInUser : u)),
          isLoggedIn: true,
          hasCompletedAssessment: true,
        });
        return true;
      },

      loginAsDemo: () => {
        set((state) => {
          const existingDemo = state.users.find((u) => u.id === DEMO_USER_ID);
          const demoUser = existingDemo
            ? { ...existingDemo, isOnline: true, lastActive: new Date() }
            : createDemoUser();

          const updatedUsers = existingDemo
            ? state.users.map((u) => (u.id === DEMO_USER_ID ? demoUser : u))
            : [...state.users, demoUser];

          const hasDemoActivities = state.activities.some((a) => a.userId === DEMO_USER_ID);
          const updatedActivities = hasDemoActivities
            ? state.activities
            : [...createDemoActivities(), ...state.activities];

          return {
            user: demoUser,
            users: updatedUsers,
            activities: updatedActivities,
            isLoggedIn: true,
            hasCompletedAssessment: true,
          };
        });
      },

      register: async (username, email, password) => {
        const { users, credentials } = get();
        const normalizedEmail = email.trim().toLowerCase();
        const trimmedUsername = username.trim();

        if (
          users.some(
            (u) =>
              u.email.toLowerCase() === normalizedEmail ||
              u.username.toLowerCase() === trimmedUsername.toLowerCase()
          )
        ) {
          return false;
        }

        const newUser: User = {
          id: Date.now().toString(),
          username: trimmedUsername,
          email: normalizedEmail,
          displayName: trimmedUsername,
          profileImage: null,
          bio: "",
          level: 1,
          joinDate: new Date(),
          lastActive: new Date(),
          streakDays: 1,
          attributes: initialAttributes(),
          friends: [],
          isOnline: true,
        };

        set((state) => ({
          users: [...state.users, newUser],
          credentials: { ...credentials, [normalizedEmail]: password },
          user: newUser,
          isLoggedIn: true,
          hasCompletedAssessment: false,
        }));

        return true;
      },

      logout: () => {
        set((state) => ({
          user: null,
          isLoggedIn: false,
          users: state.user
            ? state.users.map((u) =>
                u.id === state.user?.id ? { ...u, isOnline: false } : u
              )
            : state.users,
        }));
      },

      updateUserAttributes: (attributes) => {
        set((state) => {
          if (!state.user) return state;

          const totalLevel = Math.floor(
            attributes.reduce((sum, attr) => sum + attr.level, 0) / attributes.length
          );

          const updatedUser: User = {
            ...state.user,
            attributes,
            level: totalLevel > 0 ? totalLevel : 1,
            lastActive: new Date(),
          };

          const updatedUsers = state.users.map((u) =>
            u.id === updatedUser.id ? updatedUser : u
          );

          return {
            user: updatedUser,
            users: updatedUsers,
          };
        });
      },

      addXp: (attributeType, subAttributeName, amount, description) => {
        if (amount <= 0) return;

        set((state) => {
          if (!state.user) return state;

          const updatedAttributes = [...state.user.attributes];
          const attrIndex = updatedAttributes.findIndex((a) => a.type === attributeType);

          if (attrIndex === -1) return state;

          const attribute = { ...updatedAttributes[attrIndex] };

          if (subAttributeName) {
            const subAttrIndex = attribute.subAttributes.findIndex(
              (sa) => sa.name === subAttributeName
            );

            if (subAttrIndex === -1) return state;

            const subAttribute = { ...attribute.subAttributes[subAttrIndex] };
            subAttribute.xpCurrent += amount;

            while (subAttribute.xpCurrent >= subAttribute.xpRequired) {
              subAttribute.xpCurrent -= subAttribute.xpRequired;
              subAttribute.level += 1;
              subAttribute.xpRequired = Math.floor(subAttribute.xpRequired * 1.5);
            }

            const updatedSubAttributes = [...attribute.subAttributes];
            updatedSubAttributes[subAttrIndex] = subAttribute;
            attribute.subAttributes = updatedSubAttributes;

            attribute.level = Math.max(
              1,
              Math.floor(
                attribute.subAttributes.reduce((sum, sa) => sum + sa.level, 0) /
                  attribute.subAttributes.length
              )
            );
            attribute.xpCurrent += amount;
            attribute.xpRequired = calculateXpRequired(attribute.level);
            while (attribute.xpCurrent >= attribute.xpRequired) {
              attribute.xpCurrent -= attribute.xpRequired;
            }
          } else {
            attribute.xpCurrent += amount;

            while (attribute.xpCurrent >= attribute.xpRequired) {
              attribute.xpCurrent -= attribute.xpRequired;
              attribute.level += 1;
              attribute.xpRequired = Math.floor(attribute.xpRequired * 1.5);
            }
          }

          updatedAttributes[attrIndex] = attribute;

          const totalLevel = Math.floor(
            updatedAttributes.reduce((sum, attr) => sum + attr.level, 0) /
              updatedAttributes.length
          );

          const updatedUser: User = {
            ...state.user,
            attributes: updatedAttributes,
            level: totalLevel > 0 ? totalLevel : 1,
            lastActive: new Date(),
          };

          const updatedUsers = state.users.map((u) =>
            u.id === updatedUser.id ? updatedUser : u
          );

          const newActivity: Activity = {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            userId: state.user.id,
            attributeType,
            subAttributeName: subAttributeName || undefined,
            description:
              description?.trim() ||
              `Completed ${subAttributeName ? `${subAttributeName} ` : ""}${attributeType} activity`,
            xpGained: amount,
            timestamp: new Date(),
          };

          return {
            user: updatedUser,
            users: updatedUsers,
            activities: [newActivity, ...state.activities],
          };
        });
      },

      setHasCompletedAssessment: (value) => {
        set({ hasCompletedAssessment: value });
      },

      updateUser: (userData) => {
        set((state) => {
          if (!state.user) return state;

          const updatedUser = {
            ...state.user,
            ...userData,
            lastActive: new Date(),
          };

          const updatedUsers = state.users.map((u) =>
            u.id === updatedUser.id ? updatedUser : u
          );

          return {
            user: updatedUser,
            users: updatedUsers,
          };
        });
      },

      getUsers: () => {
        const users = get().users;
        return users.length > 0 ? users : mockUsers;
      },

      addFriend: (userId) => {
        set((state) => {
          if (!state.user) return state;
          if (state.user.friends.includes(userId)) return state;

          const updatedUser = {
            ...state.user,
            friends: [...state.user.friends, userId],
          };

          const updatedUsers = state.users.map((u) =>
            u.id === updatedUser.id ? updatedUser : u
          );

          return {
            user: updatedUser,
            users: updatedUsers,
          };
        });
      },

      removeFriend: (userId) => {
        set((state) => {
          if (!state.user) return state;

          const updatedUser = {
            ...state.user,
            friends: state.user.friends.filter((id) => id !== userId),
          };

          const updatedUsers = state.users.map((u) =>
            u.id === updatedUser.id ? updatedUser : u
          );

          return {
            user: updatedUser,
            users: updatedUsers,
          };
        });
      },

      getUserById: (userId) => {
        return get().users.find((u) => u.id === userId);
      },
    }),
    {
      name: "level-atop-storage",
      merge: (persistedState, currentState) => {
        const typedPersisted = (persistedState || {}) as Partial<AuthState>;
        const persistedUsers = typedPersisted.users || [];
        const existingIds = new Set(persistedUsers.map((u) => u.id));
        const missingMocks = mockUsers.filter((m) => !existingIds.has(m.id));
        return {
          ...currentState,
          ...typedPersisted,
          users: [...persistedUsers, ...missingMocks],
          credentials: {
            ...seededCredentials,
            ...(typedPersisted.credentials || {}),
          },
          activities: typedPersisted.activities || [],
        };
      },
    }
  )
);

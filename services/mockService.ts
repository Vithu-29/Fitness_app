import AsyncStorage from '@react-native-async-storage/async-storage';
import staticUsers from '../assets/mock/users.json';

const REGISTERED_USERS_KEY = 'fitbuddy_registered_users';

// Enhanced mock data with better images and content
const mockItems = [
    {
        id: "ex1",
        title: "HIIT Cardio Blast",
        description: "High-intensity interval training to torch calories and boost cardiovascular endurance. Get your heart pumping with this explosive 15-minute workout.",
        image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&auto=format&fit=crop&q=80",
        category: "exercise",
        status: "intermediate",
        duration: "15 min",
        calories: 200
    },
    {
        id: "wl1",
        title: "Hydration Essentials",
        description: "Discover the science of proper hydration, learn how much water your body needs daily, and get practical tips to maintain optimal fluid balance throughout the day.",
        image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&auto=format&fit=crop&q=80",
        category: "wellness",
        status: "tip"
    },
    {
        id: "wl2",
        title: "Mindful Breathing",
        description: "Master powerful breathing techniques to reduce stress, improve focus, and activate your body's natural relaxation response. Practice anywhere, anytime.",
        image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&auto=format&fit=crop&q=80",
        category: "wellness",
        status: "practice"
    },
    {
        id: "ex2",
        title: "Strength Foundations",
        description: "Build a solid base with this beginner-friendly strength training routine. Focus on proper form and bodyweight exercises to develop functional strength safely.",
        image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&auto=format&fit=crop&q=80",
        category: "exercise",
        status: "beginner",
        duration: "25 min",
        calories: 150
    },
    {
        id: "wl3",
        title: "Sleep Optimization",
        description: "Transform your sleep quality with evidence-based techniques and bedtime routines. Learn how to create the perfect sleep environment for deep, restorative rest.",
        image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=800&auto=format&fit=crop&q=80",
        category: "wellness",
        status: "guide"
    },
    {
        id: "ex3",
        title: "Core Power",
        description: "Strengthen your core with targeted exercises that build stability, improve posture, and protect your spine. Essential for overall fitness and daily activities.",
        image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&auto=format&fit=crop&q=80",
        category: "exercise",
        status: "intermediate",
        duration: "18 min",
        calories: 120
    },
    {
        id: "wl4",
        title: "Nutrition Basics",
        description: "Understand macronutrients, portion control, and balanced eating habits. Learn how to fuel your body properly for optimal performance and wellbeing.",
        image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&auto=format&fit=crop&q=80",
        category: "wellness",
        status: "guide"
    },
    {
        id: "ex4",
        title: "Evening Stretch",
        description: "Wind down with this relaxing 15-minute stretching routine. Release muscle tension, improve flexibility, and prepare your body for a restful night's sleep.",
        image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&auto=format&fit=crop&q=80",
        category: "exercise",
        status: "beginner",
        duration: "15 min",
        calories: 60
    },
    {
        id: "wl5",
        title: "Stress Management",
        description: "Develop healthy coping strategies to manage daily stress. Explore meditation, journaling, and mindfulness techniques for better mental health.",
        image: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=800&auto=format&fit=crop&q=80",
        category: "wellness",
        status: "practice"
    }
];

export const fetchItems = async () => {
    // Simulate network delay
    await new Promise((res) => setTimeout(res, 400));
    return mockItems as any[];
};

export const fetchUsers = async () => {
    await new Promise((res) => setTimeout(res, 200));
    try {
        const raw = await AsyncStorage.getItem(REGISTERED_USERS_KEY);
        const registered = raw ? JSON.parse(raw) : [];
        return [...staticUsers, ...registered];
    } catch (e) {
        return staticUsers as any[];
    }
};

export const findUser = async (username: string, password: string) => {
    const list = await fetchUsers();
    return list.find((u) => u.username === username && u.password === password) || null;
};

export const addUser = async (user: { id: string; username: string; password: string; name: string }) => {
    try {
        const raw = await AsyncStorage.getItem(REGISTERED_USERS_KEY);
        const registered = raw ? JSON.parse(raw) : [];
        registered.push(user);
        await AsyncStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(registered));
        return true;
    } catch (e) {
        return false;
    }
};
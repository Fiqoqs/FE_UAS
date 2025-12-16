// Sample Data Generator for Fitness & Health Tracker
// Copy and paste this script into your browser console to populate test data

// ============================================
// COMMUNITIES SAMPLE DATA (15 communities)
// ============================================

const sampleCommunities = [
    { id: Date.now() + 1, name: "Morning Runners Club", type: "Running", description: "Join us for morning runs every weekday at 6 AM", members_count: 45, created_at: "2024-01-15T06:00:00Z" },
    { id: Date.now() + 2, name: "Yoga Enthusiasts", type: "Yoga", description: "Daily yoga sessions and meditation", members_count: 32, created_at: "2024-01-20T10:00:00Z" },
    { id: Date.now() + 3, name: "Cycling Warriors", type: "Cycling", description: "Weekend cycling trips and challenges", members_count: 28, created_at: "2024-02-01T08:00:00Z" },
    { id: Date.now() + 4, name: "Gym Bros United", type: "Gym", description: "Strength training and bodybuilding community", members_count: 67, created_at: "2024-02-10T07:00:00Z" },
    { id: Date.now() + 5, name: "Healthy Eaters", type: "Nutrition", description: "Share healthy recipes and meal plans", members_count: 89, created_at: "2024-02-15T12:00:00Z" },
    { id: Date.now() + 6, name: "Mental Wellness Group", type: "Mental Health", description: "Support group for mental health and mindfulness", members_count: 54, created_at: "2024-03-01T09:00:00Z" },
    { id: Date.now() + 7, name: "Fitness Newbies", type: "General", description: "Beginners welcome! Start your fitness journey here", members_count: 123, created_at: "2024-03-10T10:00:00Z" },
    { id: Date.now() + 8, name: "Trail Runners", type: "Running", description: "Off-road running and nature trails", members_count: 34, created_at: "2024-03-15T06:30:00Z" },
    { id: Date.now() + 9, name: "Hot Yoga Studio", type: "Yoga", description: "Bikram and hot yoga sessions", members_count: 41, created_at: "2024-03-20T11:00:00Z" },
    { id: Date.now() + 10, name: "Mountain Bikers", type: "Cycling", description: "Extreme mountain biking adventures", members_count: 25, created_at: "2024-04-01T08:00:00Z" },
    { id: Date.now() + 11, name: "CrossFit Community", type: "Gym", description: "High-intensity CrossFit workouts", members_count: 78, created_at: "2024-04-05T07:00:00Z" },
    { id: Date.now() + 12, name: "Vegan Athletes", type: "Nutrition", description: "Plant-based nutrition for athletes", members_count: 56, created_at: "2024-04-10T13:00:00Z" },
    { id: Date.now() + 13, name: "Meditation Masters", type: "Mental Health", description: "Advanced meditation techniques", members_count: 38, created_at: "2024-04-15T18:00:00Z" },
    { id: Date.now() + 14, name: "Senior Fitness", type: "General", description: "Fitness for seniors 60+", members_count: 67, created_at: "2024-04-20T09:00:00Z" },
    { id: Date.now() + 15, name: "5K Marathon Prep", type: "Running", description: "Training for 5K marathons together", members_count: 92, created_at: "2024-05-01T06:00:00Z" }
];

// Save to localStorage
localStorage.setItem('fitness_communities', JSON.stringify(sampleCommunities));
console.log('✅ Added 15 communities to localStorage');

// ============================================
// EXERCISE PLANS SAMPLE DATA (20 plans)
// ============================================

const samplePlans = [
    { id: Date.now() + 101, name: "Beginner's Full Body", difficulty: "Beginner", duration: 4, target: "General Fitness", days_per_week: 3, description: "Perfect starter program for total beginners", created_at: "2024-01-10T10:00:00Z" },
    { id: Date.now() + 102, name: "Fat Burning HIIT", difficulty: "Intermediate", duration: 6, target: "Weight Loss", days_per_week: 5, description: "High-intensity interval training for maximum fat loss", created_at: "2024-01-15T10:00:00Z" },
    { id: Date.now() + 103, name: "Muscle Builder Pro", difficulty: "Advanced", duration: 12, target: "Muscle Gain", days_per_week: 6, description: "Advanced muscle building program", created_at: "2024-01-20T10:00:00Z" },
    { id: Date.now() + 104, name: "Marathon Training", difficulty: "Intermediate", duration: 16, target: "Endurance", days_per_week: 5, description: "Complete marathon preparation plan", created_at: "2024-02-01T10:00:00Z" },
    { id: Date.now() + 105, name: "Yoga Flow 30 Days", difficulty: "Beginner", duration: 4, target: "Flexibility", days_per_week: 6, description: "Daily yoga for flexibility and peace", created_at: "2024-02-05T10:00:00Z" },
    { id: Date.now() + 106, name: "Couch to 5K", difficulty: "Beginner", duration: 8, target: "Endurance", days_per_week: 3, description: "Get off the couch and run your first 5K", created_at: "2024-02-10T10:00:00Z" },
    { id: Date.now() + 107, name: "Shred in 8 Weeks", difficulty: "Advanced", duration: 8, target: "Weight Loss", days_per_week: 6, description: "Ultimate shredding program", created_at: "2024-02-15T10:00:00Z" },
    { id: Date.now() + 108, name: "Powerlifting Basics", difficulty: "Intermediate", duration: 12, target: "Muscle Gain", days_per_week: 4, description: "Learn the big three lifts", created_at: "2024-03-01T10:00:00Z" },
    { id: Date.now() + 109, name: "Core Crusher", difficulty: "Beginner", duration: 6, target: "General Fitness", days_per_week: 4, description: "Build a strong core foundation", created_at: "2024-03-05T10:00:00Z" },
    { id: Date.now() + 110, name: "Advanced Calisthenics", difficulty: "Advanced", duration: 16, target: "Muscle Gain", days_per_week: 5, description: "Master bodyweight movements", created_at: "2024-03-10T10:00:00Z" },
    { id: Date.now() + 111, name: "Cardio Blast", difficulty: "Intermediate", duration: 4, target: "Weight Loss", days_per_week: 5, description: "Intense cardio for quick results", created_at: "2024-03-15T10:00:00Z" },
    { id: Date.now() + 112, name: "Stretching Routine", difficulty: "Beginner", duration: 2, target: "Flexibility", days_per_week: 7, description: "Daily stretching for better mobility", created_at: "2024-03-20T10:00:00Z" },
    { id: Date.now() + 113, name: "Beast Mode Bulk", difficulty: "Advanced", duration: 20, target: "Muscle Gain", days_per_week: 6, description: "Mass gaining program for serious lifters", created_at: "2024-04-01T10:00:00Z" },
    { id: Date.now() + 114, name: "Home Workout Plan", difficulty: "Beginner", duration: 8, target: "General Fitness", days_per_week: 4, description: "No equipment needed home workouts", created_at: "2024-04-05T10:00:00Z" },
    { id: Date.now() + 115, name: "CrossFit Fundamentals", difficulty: "Intermediate", duration: 8, target: "General Fitness", days_per_week: 5, description: "Learn CrossFit basics", created_at: "2024-04-10T10:00:00Z" },
    { id: Date.now() + 116, name: "Half Marathon Prep", difficulty: "Intermediate", duration: 12, target: "Endurance", days_per_week: 4, description: "Train for your first half marathon", created_at: "2024-04-15T10:00:00Z" },
    { id: Date.now() + 117, name: "Pilates Core", difficulty: "Beginner", duration: 6, target: "Flexibility", days_per_week: 3, description: "Pilates for core strength", created_at: "2024-04-20T10:00:00Z" },
    { id: Date.now() + 118, name: "Summer Shred", difficulty: "Advanced", duration: 10, target: "Weight Loss", days_per_week: 6, description: "Get beach ready this summer", created_at: "2024-05-01T10:00:00Z" },
    { id: Date.now() + 119, name: "Senior Strength", difficulty: "Beginner", duration: 8, target: "General Fitness", days_per_week: 3, description: "Gentle strength training for seniors", created_at: "2024-05-05T10:00:00Z" },
    { id: Date.now() + 120, name: "Athletic Performance", difficulty: "Advanced", duration: 16, target: "Endurance", days_per_week: 5, description: "Peak athletic performance training", created_at: "2024-05-10T10:00:00Z" }
];

// Save to localStorage
localStorage.setItem('fitness_exercise_plans', JSON.stringify(samplePlans));
console.log('✅ Added 20 exercise plans to localStorage');

// ============================================
// INSTRUCTIONS
// ============================================
console.log('\n📋 INSTRUCTIONS:');
console.log('1. Open your browser DevTools (F12)');
console.log('2. Go to Console tab');
console.log('3. Copy and paste this entire script');
console.log('4. Press Enter');
console.log('5. Refresh your page');
console.log('6. Navigate to Communities or Exercise Plans tabs');
console.log('7. You should see pagination controls!');
console.log('\n✨ Total: 15 Communities + 20 Exercise Plans');
console.log('🔄 Pagination shows 9 items per page');
console.log('📄 Communities will have 2 pages (9 + 6)');
console.log('📄 Exercise Plans will have 3 pages (9 + 9 + 2)');

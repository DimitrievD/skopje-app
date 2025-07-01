// English translations - base language
export const en = {
    common: {
        login: 'Login',
        register: 'Register',
        logout: 'Logout',
        home: 'Home',
        calendar: 'Calendar',
        events: 'Events',
        myEvents: 'My Events',
        createEvent: 'Create Event',
        loading: 'Loading...',
        error: 'Error',
        submit: 'Submit',
        cancel: 'Cancel',
        save: 'Save',
        delete: 'Delete',
        edit: 'Edit',
        search: 'Search',
    },
    header: {
        yourskopje: 'YourSkopje',
        greeting: 'Hi, {name}',
    },
    auth: {
        loginTitle: 'Login to YourSkopje',
        registerTitle: 'Join YourSkopje',
        email: 'Email',
        password: 'Password',
        confirmPassword: 'Confirm Password',
        noAccount: "Don't have an account?",
        registerNow: 'Register Now',
        alreadyAccount: 'Already have an account?',
        loginHere: 'Login here',
        loggingIn: 'Logging in...',
        registering: 'Registering...',
    },
    pages: {
        notFound: 'Page Not Found',
        notFoundDesc: "The page you're looking for doesn't exist.",
        tourism: 'Tourism',
        culture: 'Culture',
        food: 'Food',
        about: 'About',
        contact: 'Contact',
        faq: 'FAQ',
        help: 'Help',
        privacy: 'Privacy Policy',
        terms: 'Terms of Service',
    },
    sidebar: {
        tourismDesc: "Discover Skopje's rich history, from ancient Roman ruins to Ottoman architecture.",
        cultureDesc: "Experience the vibrant cultural scene with museums, galleries, and theaters.",
        foodDesc: "Taste authentic Macedonian cuisine in traditional restaurants and modern eateries.",
    }
};

export type TranslationKeys = typeof en;

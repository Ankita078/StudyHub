// Get currently logged-in user
export const getCurrentUser = () => {

    const user =
        localStorage.getItem("studyhubCurrentUser");

    if (!user) {
        return null;
    }

    try {
        return JSON.parse(user);
    } catch (error) {
        console.error("Invalid current user data");

        localStorage.removeItem("studyhubCurrentUser");

        return null;
    }
};


// Check whether user is logged in
export const isLoggedIn = () => {

    return localStorage.getItem(
        "studyhubCurrentUser"
    ) !== null;

};


// Get current user's house
export const getCurrentUserHouse = () => {

    const user = getCurrentUser();

    if (!user) {
        return null;
    }

    return user.house;
};


// Get current user's points
export const getCurrentUserPoints = () => {

    const user = getCurrentUser();

    if (!user) {
        return 0;
    }

    return user.points || 0;
};


// Update current user
export const updateCurrentUser = (updatedData) => {

    const currentUser = getCurrentUser();

    if (!currentUser) {
        return null;
    }

    const updatedUser = {
        ...currentUser,
        ...updatedData
    };


    // Update current user
    localStorage.setItem(
        "studyhubCurrentUser",
        JSON.stringify(updatedUser)
    );


    // Update user inside all users
    const users =
        JSON.parse(
            localStorage.getItem("studyhubUsers")
        ) || [];


    const updatedUsers = users.map((user) => {

        if (user.id === currentUser.id) {
            return updatedUser;
        }

        return user;

    });


    localStorage.setItem(
        "studyhubUsers",
        JSON.stringify(updatedUsers)
    );


    return updatedUser;
};


// Logout
export const logoutUser = () => {

    localStorage.removeItem(
        "studyhubCurrentUser"
    );

};


// =========================================
// STUDY HOURS
// =========================================

// Get current user's study hours
export const getCurrentUserStudyHours = () => {

    const user = getCurrentUser();

    if (!user) {
        return 0;
    }

    return user.studyHours || 0;
};


// Add study hours to current user
export const addStudyHours = (hours) => {

    const currentUser = getCurrentUser();

    if (!currentUser) {
        return null;
    }

    const updatedUser = {
        ...currentUser,
        studyHours: (currentUser.studyHours || 0) + hours
    };


    // Update current logged-in user
    localStorage.setItem(
        "studyhubCurrentUser",
        JSON.stringify(updatedUser)
    );


    // Update users list
    const users =
        JSON.parse(
            localStorage.getItem("studyhubUsers")
        ) || [];


    const updatedUsers = users.map((user) =>
        user.id === currentUser.id
            ? updatedUser
            : user
    );


    localStorage.setItem(
        "studyhubUsers",
        JSON.stringify(updatedUsers)
    );


    return updatedUser;
};


// =========================================
// HOUSE STUDY HOURS
// =========================================

// Get total study hours of a house
export const getHouseStudyHours = (houseName) => {

    const users =
        JSON.parse(
            localStorage.getItem("studyhubUsers")
        ) || [];


    return users
        .filter(
            (user) =>
                user.house?.toLowerCase() ===
                houseName?.toLowerCase()
        )
        .reduce(
            (total, user) =>
                total + (user.studyHours || 0),
            0
        );
};
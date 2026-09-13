// Add points to current user
export const addPoints = (points) => {

    const currentUser =
        JSON.parse(
            localStorage.getItem("studyhubCurrentUser")
        );

    if (!currentUser) {
        return null;
    }


    const updatedUser = {
        ...currentUser,
        points: (currentUser.points || 0) + points
    };


    // Update current user
    localStorage.setItem(
        "studyhubCurrentUser",
        JSON.stringify(updatedUser)
    );


    // Update user in all users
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


// Get current user's points
export const getPoints = () => {

    const currentUser =
        JSON.parse(
            localStorage.getItem("studyhubCurrentUser")
        );

    if (!currentUser) {
        return 0;
    }

    return currentUser.points || 0;
};
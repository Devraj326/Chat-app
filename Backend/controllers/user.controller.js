import User from "../models/user.model.js";

export const getUsersForSidebar = async (req, res) => {
    try{
        const loggedInUserId = req.user._id;

        const filteredUsers = await User.find({_id:{$ne:loggedInUserId}}).select("-password");
        
        res.status(200).json(filteredUsers);

    } catch(error){
        console.log("Error on getUsersForSidebar controller", error.message);
        res.status(500).json({error:"Internal server error"});
    }
}

export const updateGamingProfile = async (req, res) => {
    try {
        const userId = req.user._id;
        const { steam, discord, epicGames, xbox, psn, riot, battlenet, favoriteGames, bio } = req.body;

        const updateData = {};
        
        if (bio !== undefined) updateData.bio = bio;
        if (favoriteGames !== undefined) updateData.favoriteGames = favoriteGames;
        if (steam !== undefined) updateData['gamingProfiles.steam'] = steam;
        if (discord !== undefined) updateData['gamingProfiles.discord'] = discord;
        if (epicGames !== undefined) updateData['gamingProfiles.epicGames'] = epicGames;
        if (xbox !== undefined) updateData['gamingProfiles.xbox'] = xbox;
        if (psn !== undefined) updateData['gamingProfiles.psn'] = psn;
        if (riot !== undefined) updateData['gamingProfiles.riot'] = riot;
        if (battlenet !== undefined) updateData['gamingProfiles.battlenet'] = battlenet;

        const updatedUser = await User.findByIdAndUpdate(
            userId,
            { $set: updateData },
            { new: true }
        ).select("-password");

        res.status(200).json(updatedUser);
    } catch (error) {
        console.log("Error in updateGamingProfile controller", error.message);
        res.status(500).json({ error: "Internal server error" });
    }
};

export const updateGamingStatus = async (req, res) => {
    try {
        const userId = req.user._id;
        const { status, currentGame, customStatus } = req.body;

        const updateData = {};
        if (status) updateData['gamingStatus.status'] = status;
        if (currentGame !== undefined) updateData['gamingStatus.currentGame'] = currentGame;
        if (customStatus !== undefined) updateData['gamingStatus.customStatus'] = customStatus;

        const updatedUser = await User.findByIdAndUpdate(
            userId,
            { $set: updateData },
            { new: true }
        ).select("-password");

        res.status(200).json(updatedUser);
    } catch (error) {
        console.log("Error in updateGamingStatus controller", error.message);
        res.status(500).json({ error: "Internal server error" });
    }
};

export const getUserProfile = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findById(id).select("-password");
        
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        res.status(200).json(user);
    } catch (error) {
        console.log("Error in getUserProfile controller", error.message);
        res.status(500).json({ error: "Internal server error" });
    }
};
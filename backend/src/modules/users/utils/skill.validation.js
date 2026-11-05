function validateSkills(skills) {
    if (!Array.isArray(skills)) {
        return false;
    }
    for (let i = 0; i < skills.length; i++) {//chofha vide

        if (typeof skills[i] !== "string" || skills[i].trim() === "") {
            return false;
        }
    }

    return true;
}

module.exports = validateSkills;
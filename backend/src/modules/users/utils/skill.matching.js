function calculateSkillMatch(userSkills, requiredSkills) {

    if (!Array.isArray(userSkills) || !Array.isArray(requiredSkills)) {
        return 0;
    }

    if (requiredSkills.length === 0) {
        return 0;
    }

    let matchedSkills = 0;

    for (let i = 0; i < requiredSkills.length; i++) {

        for (let j = 0; j < userSkills.length; j++) {

            if (requiredSkills[i].trim().toLowerCase() === userSkills[j].trim().toLowerCase()) {
                matchedSkills++;
                break;
            }
        }
    }

    return Math.round((matchedSkills / requiredSkills.length) * 100);
}

module.exports = calculateSkillMatch;
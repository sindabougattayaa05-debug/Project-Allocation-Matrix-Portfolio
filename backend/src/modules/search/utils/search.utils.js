const buildSearchConditions = ({
    keyword,
    category,
    minBudget,
    maxBudget
}) => {
    const conditions = {};

    if (keyword) {
        conditions.keyword = keyword;
    }

    if (category) {
        conditions.category = category;
    }

    if (minBudget !== undefined && minBudget !== null) {
        conditions.minBudget = Number(minBudget);
    }

    if (maxBudget !== undefined && maxBudget !== null) {
        conditions.maxBudget = Number(maxBudget);
    }

    return conditions;
};

module.exports = { buildSearchConditions };

let skills = [
    { id: 1, name: 'Node.js', level: 'Beginner' }
];
let nextId = 2;

const findAll = () => skills;
const findById = (id) => skills.find((item) => item.id === id);

const create = (data) => {
    const skill = { id: nextId++, ...data };
    skills.push(skill);
    return skill;
};

const update = (id, data) => {
    const skill = findById(id);
    if (!skill) return null;
    Object.assign(skill, data);
    return skill;
};

const remove = (id) => {
    const index = skills.findIndex((item) => item.id === id);
    if (index === -1) return false;
    skills.splice(index, 1);
    return true;
};

module.exports = { findAll, findById, create, update, remove };

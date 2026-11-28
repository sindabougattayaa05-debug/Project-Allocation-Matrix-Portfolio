const User = require("./user.model");
const bcrypt = require("bcrypt");
const validateSkills = require("./utils/skill.validation");
const { v4: uuidv4 } = require("uuid");
const jwt = require("jsonwebtoken");
const userController = {
    showall: async (req, res) => {
        try {
            const users = await User.findAll({
            attributes: { exclude: ["password"] }
        });

        const result = users.map(user => {
            const data = user.toJSON();

            if (typeof data.skills === "string") {
                data.skills = JSON.parse(data.skills);
            }

            return data;
        });
        res.status(200).json(result);
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    },
    showbyId: async (req, res) => {
        try {
            const id = req.params.id;

            const user = await User.findByPk(id, {
                attributes: { exclude: ["password"] }
            });

            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }
            const data = user.toJSON();//transforme duseq model to javaS obj
             if (typeof data.skills === "string") {
                data.skills = JSON.parse(data.skills);}
            res.status(200).json(data);

        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    },
    create: async (req, res) => {
    try {
        const {
            firstname,
            lastname,
            username,
            password,
            role,
            bio
        } = req.body;

        const skills = req.body.skills === undefined
            ? []
            : req.body.skills;

        // 1. Validate required fields
        if (!firstname || !lastname || !username || !password || !role) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        // 2. Validate role
        if (!['client', 'freelancer'].includes(role)) {
            return res.status(400).json({
                message: "Please choose Client or Freelancer"
            });
        }

        // 3. Validate skills
        if (!validateSkills(skills)) {
            return res.status(400).json({
                message: "Skills invalides"
            });
        }

        // 4. Check if username already exists
        const userexist = await User.findOne({
            where: { username }
        });

        if (userexist) {
            return res.status(409).json({
                message: "Username already exists"
            });
        }

        // 5. Generate ID
        const id = uuidv4();

        // 6. Hash password
        const hashpassword = await bcrypt.hash(password, 10);

        // 7. Create user
        const user = await User.create({
            id,
            firstname,
            lastname,
            username,
            password: hashpassword,
            role,
            bio,
            skills
        });

        // 8. Return response
        return res.status(201).json({
            message: "User created successfully",
            user: {
                id: user.id,
                firstname: user.firstname,
                lastname: user.lastname,
                username: user.username,
                role: user.role,
                bio: user.bio,
                skills: user.skills
            }
        });

    } catch (err) {
        console.error("CREATE ERROR:", err);

        return res.status(500).json({
            message: err.message
        });
    }
},
    login: async (req, res) => {
        try {
            const { username, password } = req.body;
        if (!username || !password) {
            return res.status(400).json({
                message: "Username et password obligatoires"
            });
        }
        const user = await User.findOne({
            where: { username: username }
        });
        if (!user) {
            return res.status(404).json({
                message: "Username incorrect"
            });
        }
        const passwordCorrect = await bcrypt.compare(
            password,
            user.password
        );// Comparer le password avec le password stocké deja
        if (!passwordCorrect) {
            return res.status(401).json({
                message: "Password incorrect"
            });
        }
        const data = user.toJSON();
        if (typeof data.skills === "string") {
            data.skills = JSON.parse(data.skills);
        }
        res.status(200).json({
            message: "Login successful",
            user: {
                id: user.id,
                firstname: user.firstname,
                lastname: user.lastname,
                username: user.username,
                role: user.role,
                bio: user.bio,
                skills: data.skills
                
            }//retourne l'info du user
        });}
        catch (err) {
            res.status(500).json({
                message: err.message
             });
        }
    },


register: async (req, res) => {
    try {
        const {
            firstname,
            lastname,
            username,
            password,
            role
        } = req.body;

        if (!firstname || !lastname || !username || !password || !role) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (!['client', 'freelancer'].includes(role)) {
            return res.status(400).json({
                message: "Invalid role"
            });
        }

        const userexist = await User.findOne({
            where: { username: username }
        });

        if (userexist) {
            return res.status(409).json({
                message: "Username already exists"
            });
        }

        const id = uuidv4();
        const hashpassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            id,
            firstname,
            lastname,
            username,
            password: hashpassword,
            role,
            bio: "",
            skills: []
        });

        res.status(201).json({
            message: "User registered successfully",
            user: {
                id: user.id,
                firstname: user.firstname,
                lastname: user.lastname,
                username: user.username,
                role: user.role,
                bio: user.bio,
                skills: user.skills
            }
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
},


    update: async (req, res) => {
        try {
            const id = req.params.id;

            const user = await User.findByPk(id);

            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }

            const { firstname, lastname, username, password, bio, skills } = req.body;
            if (skills !== undefined && !validateSkills(skills)) {
                return res.status(400).json({
                    message: "Skills invalides"
                });
            }
            const data = {
                firstname,
                lastname,
                username,
                bio,
                skills
            };

            if (password) {
                data.password = await bcrypt.hash(password, 10);
            }

            await user.update(data);

            res.status(200).json({ message: "User updated successfully" });

        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    },
    delete: async (req, res) => {
        try {
            const id = req.params.id;

            const user = await User.findByPk(id);

            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }

            await user.destroy();

            res.status(200).json({ message: "User deleted successfully" });

        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    }

};

module.exports = userController;

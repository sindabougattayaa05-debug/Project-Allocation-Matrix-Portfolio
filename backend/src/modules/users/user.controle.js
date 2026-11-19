
const User = require("./user.model");
const bcrypt = require("bcrypt");
const validateSkills = require("./utils/skill.validation");
const { v4: uuidv4 } = require("uuid");
const jwt = require("jsonwebtoken");

const userController = {

    // Show all users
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

            return res.status(200).json(result);

        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    },

    // Show user by ID
    showbyId: async (req, res) => {
        try {
            const id = req.params.id;

            const user = await User.findByPk(id, {
                attributes: { exclude: ["password"] }
            });

            if (!user) {
                return res.status(404).json({
                    message: "User not found"
                });
            }

            const data = user.toJSON();

            if (typeof data.skills === "string") {
                data.skills = JSON.parse(data.skills);
            }

            return res.status(200).json(data);

        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    },

    // Create user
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

            if (!firstname || !lastname || !username || !password) {
                return res.status(400).json({
                    message: "All required fields must be filled"
                });
            }

            if (!role || !["client", "freelancer"].includes(role)) {
                return res.status(400).json({
                    message: "Please choose Client or Freelancer"
                });
            }

            if (!validateSkills(skills)) {
                return res.status(400).json({
                    message: "Skills invalides"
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
                bio,
                skills
            });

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
            res.status(500).json({ message: err.message });
        }
    },

    // Login user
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
            );

            if (!passwordCorrect) {
                return res.status(401).json({
                    message: "Password incorrect"
                });
            }

            const data = user.toJSON();

            if (typeof data.skills === "string") {
                data.skills = JSON.parse(data.skills);
            }

            // Generate JWT token
            if (!process.env.JWT_SECRET) {
                throw new Error("JWT_SECRET is not configured");
            }

            const token = jwt.sign(
                {
                    id: user.id,
                    role: user.role
                },
                process.env.JWT_SECRET,
                {
                    expiresIn: "1d"
                }
            );

            return res.status(200).json({
                message: "Login successful",
                token: token,
                user: {
                    id: user.id,
                    firstname: user.firstname,
                    lastname: user.lastname,
                    username: user.username,
                    role: user.role,
                    bio: user.bio,
                    skills: data.skills
                }
            });

        } catch (err) {
            console.error("LOGIN ERROR:", err);

            res.status(500).json({
                message: err.message
            });
        }
    },

    // Register user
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

            if (!["client", "freelancer"].includes(role)) {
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

            return res.status(201).json({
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
            console.error("REGISTER ERROR:", err);

            res.status(500).json({
                message: err.message
            });
        }
    },

    // Update user
    update: async (req, res) => {
        try {
            const id = req.params.id;

            const user = await User.findByPk(id);

            if (!user) {
                return res.status(404).json({
                    message: "User not found"
                });
            }

            const {
                firstname,
                lastname,
                username,
                password,
                bio,
                skills
            } = req.body;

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

            return res.status(200).json({
                message: "User updated successfully"
            });

        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    },

    // Delete user
    delete: async (req, res) => {
        try {
            const id = req.params.id;

            const user = await User.findByPk(id);

            if (!user) {
                return res.status(404).json({
                    message: "User not found"
                });
            }

            await user.destroy();

            return res.status(200).json({
                message: "User deleted successfully"
            });

        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    }

};

module.exports = userController;

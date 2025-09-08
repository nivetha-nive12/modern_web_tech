import User from "../models/User.js";


// ----------------- TEACHER -----------------

// Teacher login
export const loginTeacher = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find teacher by email
    const teacher = await User.findOne({ email, role: "teacher" });
    console.log(teacher);
    if (!teacher) return res.status(400).json({ message: "Invalid credentials" });

    // Compare password
    const isMatch = await compare(password, teacher.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    res.status(200).json({
      message: "Login successful",
      teacher: {
        id: teacher._id,
        name: teacher.name,
        email: teacher.email,
        role: teacher.role,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Optional: Register teacher (if you want dynamic teacher creation)
export const registerTeacher = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const teacherExists = await User.findOne({ email });
    if (teacherExists) {
      return res.status(400).json({ message: "Teacher already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const teacher = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "teacher",
    });

    res.status(201).json({ message: "Teacher registered successfully", teacher });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ----------------- STUDENT -----------------

export const registerStudent = async (req, res) => {
  try {
    const { regNo, dob } = req.body;

    // Check if student already exists
    const studentExists = await User.findOne({ email: regNo, role: "student" });
    if (studentExists) {
      return res.status(400).json({ message: "Student already registered" });
    }

    // Hash DOB as password
    const hashedPassword = await bcrypt.hash(dob, 10);

    const student = await User.create({
      name: `Student-${regNo}`, // optional name
      email: regNo,
      password: hashedPassword,
      role: "student",
    });

    res.status(201).json({
      message: "Student registered successfully",
      student: {
        id: student._id,
        regNo: student.email,
        role: student.role,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// controllers/auth.c.js
import userM from "../models/user.supabase.m.js";
import bcrypt from "bcryptjs";

export const getLogin = (req, res) => {
  // Nếu đã đăng nhập, redirect về trang chủ
  if (req.session.userId) {
    return res.redirect('/');
  }
  res.render("auth/login", { layout: "auth" });
};

export const getRegister = (req, res) => {
  // Nếu đã đăng nhập, redirect về trang chủ
  if (req.session.userId) {
    return res.redirect('/');
  }
  res.render("auth/register", { layout: "auth" });
};

export const getLogout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to logout' });
    }
    res.redirect('/auth/login');
  });
};

export const postLogin = async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await userM.oneByUsername(username);
    if (!user) {
      return res.render("auth/login", { layout: "auth", error: 'Invalid username or password' });
    }

    const isPasswordValid = bcrypt.compareSync(password, user.password);
    if (!isPasswordValid) {
      return res.render("auth/login", { layout: "auth", error: 'Invalid username or password' });
    }

    // Đăng nhập thành công -> Lưu session
    req.session.userId = user.id;

    // Xử lý Ghi nhớ đăng nhập
    if (req.body.remember) {
      // Nếu chọn ghi nhớ: Set cookie sống 7 ngày (đơn vị mili-giây)
      req.session.cookie.maxAge = 7 * 24 * 60 * 60 * 1000; 
    } else {
      // Nếu không chọn: Cookie sẽ mất khi đóng trình duyệt (mặc định)
      req.session.cookie.expires = false; 
    }
    
    // Render trang thông báo thành công
    res.render("auth/loginSuccess", {
      layout: "auth",
      user: {
        username: user.username,
        name: user.name,
        email: user.email,
        initials: user.name.split(' ').map(n => n.charAt(0).toUpperCase()).join('')
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const postRegister = async (req, res) => {
  const { username, name, email, password } = req.body;
  try {
    const existingUser = await userM.oneByUsername(username);
    if (existingUser) {
      return res.render("auth/register", {
        layout: "auth",
        error: 'Username already taken',
        form: { username, name, email }
      });
    }

    const hashedPassword = bcrypt.hashSync(password, 10);
    const newUser = { username, name, email, password: hashedPassword };
    
    await userM.add(newUser);

    res.render("auth/loginSuccess", {
      layout: "auth",
      user: {
        username: username,
        name: name,
        email: email,
        initials: name.split(' ').map(n => n.charAt(0).toUpperCase()).join('')
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

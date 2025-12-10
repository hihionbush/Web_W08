// server.js
import express from 'express';
import { create } from 'express-handlebars';
import path from 'path';
import { fileURLToPath } from 'url';
import session from 'express-session';

// Import routes
import homeRouter from './routers/home.r.js';
import categoryRouter from './routers/category.r.js';
import productRouter from './routers/product.r.js';
import authRouter from './routers/auth.r.js';

// Import models
import userM from "./models/user.supabase.m.js";

// Import middleware
import { requireAuth } from './middleware/auth.js';

const app = express();
const port = 3000;

// Thiết lập __dirname variable
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Cấu hình Handlebars
const hbs = create({
    extname: '.hbs',
    layoutsDir: 'views/layouts/',
    defaultLayout: 'main',
    partialsDir: ['views/partials/'],
    helpers: {
        ifEquals: function (a, b, options) {
            return a === b ? options.fn(this) : options.inverse(this);
        },
        pages: function (totalPages, options) {
            let accum = '';
            for (let i = 1; i <= totalPages; i++) {
                accum += options.fn(i);
            }
            return accum;
        },
        sum: function (a, b) {
            return a + b;
        }
    }
});

// Đăng ký Handlebars là view engine
app.engine('.hbs', hbs.engine);
app.set('view engine', '.hbs');
app.set('views', './views');

// Phục vụ các tệp tĩnh từ thư mục assets/ 
app.use(express.static(path.join(__dirname, 'assets'))); 
// Phục vụ hình ảnh từ assets/imgs
app.use('/imgs', express.static(path.join(__dirname, 'assets/imgs'))); 

// Middleware để parse request body
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Cấu hình Session (đặt trước các router)
app.use(session({
  secret: 'secret_key_cua_ban', // Đặt chuỗi bí mật bất kỳ
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false } // false nếu chạy localhost (http)
}));

// Middleware để đưa user từ session xuống view
app.use(async (req, res, next) => {
    if (req.session.userId) {
        res.locals.user = await userM.oneById(req.session.userId);
        // Tạo initials cho avatar
        if(res.locals.user) {
             res.locals.user.initials = res.locals.user.name.split(' ').map(n => n.charAt(0).toUpperCase()).join('');
        }
    }
    next();
}); 


// Sử dụng các routes
app.use('/auth', authRouter);
// Bảo vệ các routes cần đăng nhập
app.use('/', requireAuth, homeRouter);
app.use('/categories', requireAuth, categoryRouter);
app.use('/products', requireAuth, productRouter);

// Khởi động server
app.listen(port, () => console.log(`Example app listening on port ${port}`));
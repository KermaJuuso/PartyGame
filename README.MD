controllers/
├── publicController.js     (GET - for everyone)
└── adminController.js      (POST, DELETE - admin only)

services/
├── publicService.js        (read-only)
└── adminService.js         (create, delete)

routes/
├── publicRoutes.js         (GET endpoints)
└── adminRoutes.js          (POST, DELETE endpoints)
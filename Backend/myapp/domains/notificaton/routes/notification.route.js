import express from 'express';
import { getMyNotifications, markNotificationRead, markAllRead } from '../../notificaton/controllers/notification.controller.js';
import { requireAuth } from '../../../../middlewares/auth.middlewares.js'; // adapt to your auth middleware


const router = express.Router();


// protected routes
router.get('/', requireAuth, getMyNotifications); // GET /api/notifications
router.patch('/:id/read', requireAuth, markNotificationRead); // PATCH /api/notifications/:id/read
router.patch('/mark-all-read', requireAuth, markAllRead); // PATCH /api/notifications/mark-all-read


export default router;
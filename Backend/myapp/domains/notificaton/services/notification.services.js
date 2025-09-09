// Encapsulates notification creation + helpers
import Notification from '../../notificaton/model/notification.model.js';
import User from '../../users/models/user.model.js';


/**
* Create notification and compute recipients based on type
* - type === 'admin' -> send to all users with role 'Admin'
* - type === 'reader' -> send to all users with role 'Reader'
* actorId - who triggered the action
*/
export async function createNotification({ type, blogId = null, actorId, message }) {
// determine recipients based on type
let recipients = [];
if (type === 'admin') {
const admins = await User.find({ roles: 'Admin' }).select('_id');
recipients = admins.map(a => ({ user: a._id }));
} else if (type === 'reader') {
const readers = await User.find({ roles: 'Reader' }).select('_id');
recipients = readers.map(r => ({ user: r._id }));
}


const notif = new Notification({
blog: blogId,
actor: actorId,
message,
type,
recipients,
});
await notif.save();
return notif;
}


/**
* Mark a single notification as read for a user
*/
export async function markAsRead(notificationId, userId) {
// $[elem] arrayFilters to set the matching recipient.read to true
await Notification.updateOne(
{ _id: notificationId, 'recipients.user': userId },
{ $set: { 'recipients.$.read': true } }
);
}


/**
* Mark all notifications (for which the user is a recipient) as read
*/
export async function markAllAsReadForUser(userId) {
await Notification.updateMany(
{ 'recipients.user': userId, 'recipients.read': false },
{ $set: { 'recipients.$[].read': true } },
// note: $[].read will mark *all* recipients.read true; since we filter by recipient.user, it's safe
);
}
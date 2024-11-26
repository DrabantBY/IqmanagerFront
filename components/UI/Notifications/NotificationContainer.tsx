import { useSelector } from 'react-redux';
import { AppState } from '../../../store/store';
import SingleNotification from './SingleNotification';

const NotificationContainer = () => {
  const notifications = useSelector((state: AppState) => state.notifications);
  const cap = 6; // max number of notifications shown
  const cappedNotifications = (() => {
    const len = notifications.data.length;
    if (len > cap) {
      return notifications.data.slice(len - cap);
    }
    return notifications.data;
  })();
  return (
    <div
      id="notifications-container"
      className="w-screen z-[1000] h-screen fixed pointer-events-none flex flex-col-reverse items-end inset-0 bg-transparent"
    >
      {notifications.data.length > 0 &&
        cappedNotifications.map((item, index) => (
          <SingleNotification
            key={`notification-${index}-${item.message}`}
            message={item.message}
            styles={item.styles}
          />
        ))}
    </div>
  );
};

export default NotificationContainer;

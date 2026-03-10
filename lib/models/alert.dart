enum NotificationType { warning, error, success, info }

class NotificationModel {
  final String title;
  final String description;
  final NotificationType type;
  final String time;
  final bool isNew;

  NotificationModel({
    required this.title,
    required this.description,
    required this.type,
    required this.time,
    this.isNew = true,
  });

  factory NotificationModel.fromJson(Map<String, dynamic> json) {
    NotificationType notifType;

    switch (json['level']) {
      case 'critical':
        notifType = NotificationType.error;
        break;

      case 'warning':
        notifType = NotificationType.warning;
        break;

      default:
        notifType = NotificationType.info;
    }

    return NotificationModel(
      title: json['type'] ?? "Alert",
      description: json['message'] ?? "",
      type: notifType,
      time: json['createdAt'] ?? "",
      isNew: true,
    );
  }
}
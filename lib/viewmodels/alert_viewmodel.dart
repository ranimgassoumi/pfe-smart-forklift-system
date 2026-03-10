import 'package:flutter/material.dart';
import '../models/alert.dart';
import '../repositories/alert_repository.dart';
import 'package:frontend/services/SocketService.dart';

class AlertViewModel extends ChangeNotifier {
  final AlertRepository repo;
  final SocketService socket;

  AlertViewModel({
    required this.repo,
    required this.socket,
  });

  final List<NotificationModel> _items = [];

  int selectedTab = 0;

  List<NotificationModel> get notifications => _items;

  List<NotificationModel> get filteredNotifications {
    if (selectedTab == 0) return notifications;
    return notifications.where((n) => n.isNew).toList();
  }

  Future<void> init() async {
    await load();

    socket.onRobotAlert((data) {
      final alert = NotificationModel.fromJson(data);
      _items.insert(0, alert);
      notifyListeners();
    });
  }

  Future<void> load() async {
    final alerts = await repo.fetchAlerts();

    _items.clear();
    _items.addAll(alerts);

    notifyListeners();
  }

  void changeTab(int index) {
    selectedTab = index;
    notifyListeners();
  }
}
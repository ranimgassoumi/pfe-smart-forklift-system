import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../viewmodels/alert_viewmodel.dart';
import '../models/alert.dart';
import '../repositories/alert_repository.dart';
import 'package:frontend/services/SocketService.dart';

class AlertScreen extends StatelessWidget {
  const AlertScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider(
      create: (context) => AlertViewModel(
        repo: context.read<AlertRepository>(),
        socket: context.read<SocketService>(),
      )..init(),
      child: const _AlertViewBody(),
    );
  }
}

class _AlertViewBody extends StatelessWidget {
  const _AlertViewBody();

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<AlertViewModel>();
    final items = vm.filteredNotifications;

    return Scaffold(
      appBar: AppBar(
        backgroundColor:  Color(0xFFB8D8FF), 
        title: const Text(
          "Notifications",
          style: TextStyle(
            color: Color.fromARGB(100, 255, 255, 255),
            fontWeight: FontWeight.bold,
          ),
        ),
      ),
      body: Container(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topCenter,
            end: Alignment.bottomCenter,
            colors: [
              Color(0xFFB8D8FF), // light blue
              Color.fromARGB(255, 29, 22, 226), // dark blue
            ],
          ),
        ),
        child: Column(
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                _tab(context, "Toutes", 0),
                const SizedBox(width: 10),
                _tab(context, "Non lues", 1),
              ],
            ),
            const SizedBox(height: 20),
            Expanded(
              child: items.isEmpty
                  ? const Center(
                      child: Text(
                        "Aucune notification",
                        style: TextStyle(color: Colors.white70),
                      ),
                    )
                  : ListView.builder(
                      itemCount: items.length,
                      itemBuilder: (_, i) =>
                          NotificationCard(notification: items[i]),
                    ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _tab(BuildContext context, String text, int index) {
    final vm = context.read<AlertViewModel>();
    final isActive = context.watch<AlertViewModel>().selectedTab == index;

    return GestureDetector(
      onTap: () => vm.changeTab(index),
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
        decoration: BoxDecoration(
          color: isActive ? Colors.black : Colors.transparent,
          borderRadius: BorderRadius.circular(20),
        ),
        child: Text(
          text,
          style: TextStyle(color: isActive ? Colors.white : Colors.white70),
        ),
      ),
    );
  }
}

class NotificationCard extends StatelessWidget {
  final NotificationModel notification;

  const NotificationCard({super.key, required this.notification});

  @override
  Widget build(BuildContext context) {
    Color borderColor;
    IconData icon;

    switch (notification.type) {
      case NotificationType.warning:
        borderColor = Colors.orange;
        icon = Icons.warning_amber_rounded;
        break;
      case NotificationType.error:
        borderColor = Colors.red;
        icon = Icons.cancel;
        break;
      case NotificationType.success:
        borderColor = Colors.green;
        icon = Icons.check_circle;
        break;
      case NotificationType.info:
        borderColor = Colors.blue;
        icon = Icons.info;
        break;
    }

    return Container(
      margin: const EdgeInsets.all(12),
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
  color: Colors.white.withOpacity(0.1), // شبه شفاف
  borderRadius: BorderRadius.circular(16),
  border: Border.all(color: borderColor),
),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Icon(icon, color: borderColor),
              const SizedBox(width: 10),
              Expanded(
                child: Text(
                  notification.title,
                  style: const TextStyle(
                    color: Colors.white,
                    fontWeight: FontWeight.bold,
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 8),
          Text(
            notification.description,
            style: const TextStyle(color: Colors.white70),
          ),
        ],
      ),
    );
  }
}
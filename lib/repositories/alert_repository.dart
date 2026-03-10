import '../models/alert.dart';
import '../services/api_service.dart';

class AlertRepository {
  final ApiClient api;

  AlertRepository(this.api);

  Future<List<NotificationModel>> fetchAlerts() async {
    final data = await api.getList('/api/alerts');

    return data
        .map((e) => NotificationModel.fromJson(e))
        .toList();
  }
}
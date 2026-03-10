import 'package:provider/provider.dart';
import 'services/api_service.dart';
import 'package:frontend/services/SocketService.dart';
import 'repositories/alert_repository.dart';
import 'package:provider/single_child_widget.dart';

class AppProviders {

  static List<SingleChildWidget> providers() => [

    Provider<ApiClient>(
      create: (_) => ApiClient(),
    ),

    Provider<SocketService>(
      create: (_) => SocketService(),
    ),

    ProxyProvider<ApiClient, AlertRepository>(
      update: (_, api, __) => AlertRepository(api),
    ),

  ];
}
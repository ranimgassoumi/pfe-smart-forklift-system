import 'package:socket_io_client/socket_io_client.dart' as IO;
import 'app_config.dart';

class SocketService {
  IO.Socket? socket;

  SocketService() {
    socket = IO.io(
      AppConfig.baseUrl,
      IO.OptionBuilder()
          .setTransports(['websocket'])
          .enableAutoConnect()
          .build(),
    );
  }

  void onRobotAlert(Function(dynamic) callback) {
    socket?.on('robot_alert', callback);
  }
}
import 'dart:convert';
import 'package:http/http.dart' as http;
import 'app_config.dart';

class ApiClient {
  final http.Client client = http.Client();

  Future<List<dynamic>> getList(String path) async {
    final res = await client.get(
      Uri.parse("${AppConfig.baseUrl}$path"),
    );

    if (res.statusCode != 200) {
      throw Exception("API Error");
    }

    return jsonDecode(res.body);
  }
}